#!/usr/bin/env python3
"""Optional local inventory. Read-only, offline. Prints locations, never source lines."""

import argparse
import os
from pathlib import Path
import re
from urllib.parse import unquote

HOME = Path.home()
CODEX_HOME = Path(os.environ.get('CODEX_HOME') or HOME / '.codex').expanduser()
SKIP = {'node_modules', 'dist', 'build', 'vendor', 'cache', '.cache', '__pycache__',
        '.venv', '.next', 'sessions', 'archived_sessions', 'logs', 'history'}
SENSITIVE = re.compile(r'(^\.env($|\.)|(^|[._-])(auth|token|key|credential|secret|password|history)s?([._-]|$)|\.(pem|p12|key|kdbx|db|sqlite|jsonl)$)', re.I)
RULE = re.compile(r'^(agents?(\.override)?\.md|claude(\.local)?\.md|gemini\.md|skill\.md|memory\.md|instructions\.md|\.cursorrules|\.windsurfrules|\.clinerules|\.aider\.conf\.yml|\.mcp\.json|mcp\.json|hooks\.json|copilot-instructions\.md|config\.toml|requirements\.toml|.*\.(prompt|instructions)\.md|.*\.mdc)$', re.I)
TEXT = {'.md', '.mdc', '.txt', '.prompt', '.rules', '.toml', '.json', '.jsonc', '.yaml', '.yml', '.sh', '.bash', '.zsh', '.ps1', '.py', '.ts', '.tsx', '.mjs', '.js', '.cjs', '.go', '.rs', '.ini', '.cfg'}
PATTERNS = {
    '旧模型候选': r'gpt[-_]6\.2[-_]astra',
    '旧档位候选': r'\bultra[-_]?fast\b',
    '旧模式候选': r'\bmode["\x27]?\s*[:=]\s*["\x27]?pro\b',
    '模型或参数': r'\b(model|model_provider|reasoning|model_reasoning_effort|service_tier|OPENAI_MODEL|reasoning_effort)\b["\x27]?\s*[:=]|codex\s+.*?(-m|--model)\b',
    '指令配置': r'project_doc_(fallback_filenames|max_bytes)|developer_instructions|model_instructions_file|custom_instructions|\bprofiles?[.\]]',
    '权限与工具': r'approval_policy|sandbox_mode|mcp[_-]?servers?|\bhooks?\b|core\.hookspath|\[skills[.\]]',
    '自动化或提示': r'\b(system_prompt|prompt|instructions|developer_message|default_prompt)\b|codex\s+exec\b|提示词|系统指令',
    '可能过强的措辞': r'每次.{0,24}(都|必须|先)|先读完|一律|绝对不要|等我审核|先问我|\b(ALWAYS|NEVER|MUST)\b',
    '媒体前置步骤候选': r'先.{0,15}(转录|抽帧|截帧|转写)',
}
REGEX = [(label, re.compile(pattern, 0 if '措辞' in label else re.I)) for label, pattern in PATTERNS.items()]
FOLDERS = {'.codex', '.agents', '.claude', '.cursor', '.gemini', '.windsurf', '.clinerules', '.continue', '.github', '.vscode', '.husky', 'skills', 'prompts', 'hooks', 'rules', 'commands', 'instructions', 'agents'}
VISITED = set()


def emit(path, label):
    name = str(path).replace(str(HOME), '~')
    print(''.join(c if c.isprintable() else '?' for c in name), label, sep='\t')


def skill_links(path, lines):
    # List local-looking references, never follow user-controlled links.
    for n, line in enumerate(lines, 1):
        for link in re.findall(r'\]\(([^\s)]+)\)', line):
            ref = unquote(re.split('[?#]', link, 1)[0]).strip('<>')
            if not ref or len(ref) > 400 or re.search(r'^(?:[a-zA-Z]+:|/|\\|~)', ref):
                continue
            name = Path(ref)
            if name.suffix.lower() not in TEXT or SENSITIVE.search(name.name):
                continue
            emit(Path(os.path.abspath(path.parent / name)), f'由技能 {path.parent.name} 第 {n} 行引用，仅列路径')


def inspect(path, known=False, locations_only=False):
    if path in VISITED or SENSITIVE.search(path.name) or path.name.endswith('.sample'):
        return
    VISITED.add(path)
    if path.is_symlink():
        emit(path, '符号链接，未跟随')
        return
    try:
        if not path.is_file():
            return
        parts = {s.lower() for s in path.parts}
        rule = RULE.match(path.name)
        if locations_only or parts & {'memory', 'memories'} or path.name.lower() == 'memory.md':
            emit(path, '仅列位置，不读记忆或账户内容')
            return
        scoped = known or rule or parts & FOLDERS or '提示词' in path.name
        if path.suffix.lower() not in TEXT and not rule and 'hooks' not in parts:
            return
        if path.stat().st_size > 2 * 1024 * 1024:
            if scoped:
                emit(path, '大于 2 MiB，未读')
            return
        text = path.read_bytes()
        if b'\0' in text:
            if scoped:
                emit(path, '二进制或非 UTF-8，未读')
            return
        lines = text.decode('utf-8-sig', errors='replace').splitlines()
        marks = []
        for label, regex in REGEX:
            numbers = [str(n) for n, line in enumerate(lines, 1) if regex.search(line)]
            if numbers:
                marks.append(label + ':' + ','.join(numbers[:12]) + ('...' if len(numbers) > 12 else ''))
        if scoped or marks:
            emit(path, ' | '.join(marks) or '按用途核对')
        if path.name.lower() == 'skill.md':
            skill_links(path, lines)
    except OSError:
        emit(path, '不可读')


def walk(root, known=False):
    if root.is_symlink():
        emit(root, '符号链接目录，未跟随')
        return
    if not root.is_dir():
        return
    for directory, dirs, files in os.walk(root, followlinks=False, onerror=lambda e: emit(e.filename, '不可读')):
        base = Path(directory)
        for child in list(dirs):
            target = base / child
            if child in SKIP or child == '.git' or target.is_symlink():
                dirs.remove(child)
                if target.is_symlink() and (known or child in FOLDERS or 'skills' in target.parts):
                    emit(target, '符号链接，未跟随')
                elif child == '.git' and not target.is_symlink():
                    walk(target / 'hooks', True)
        for name in sorted(files):
            inspect(base / name, known)


def global_sources():
    for folder in (CODEX_HOME, HOME / '.agents', HOME / '.claude', HOME / '.cursor', HOME / '.gemini', HOME / '.config/opencode', Path('/etc/codex')):
        if folder.is_symlink():
            emit(folder, '符号链接，未跟随')
            continue
        if not folder.is_dir():
            emit(folder, '未找到或不可访问')
            continue
        try:
            for f in folder.iterdir():
                if RULE.match(f.name) or f.name in {'settings.json', 'settings.local.json', 'config.json', 'opencode.json'} or f.name.endswith('.config.toml'):
                    inspect(f, True)
        except OSError:
            emit(folder, '不可读')
        for name in ('skills', 'agents', 'skills-cursor', 'rules', 'hooks', 'prompts', 'memories', 'commands'):
            walk(folder / name, True)
    for name in ('AGENTS.override.md', 'AGENTS.md', 'CLAUDE.md', '.cursorrules', '.mcp.json', '.config/Code/User/mcp.json', '.config/Code/User/settings.json'):
        inspect(HOME / name, True)
    inspect(HOME / '.claude.json', locations_only=True)
    for settings in (HOME / '.gitconfig', HOME / '.config/git/config', Path('/etc/gitconfig')):
        inspect(settings, locations_only=True)
    walk(HOME / '.config/Code/User/prompts', True)
    projects = HOME / '.claude/projects'
    if projects.is_dir() and not projects.is_symlink():
        for child in projects.glob('*/memory'):
            if not child.parent.is_symlink():
                walk(child, True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='只读检查指定项目与常见全局位置；仅打印路径、候选类型和行号。')
    parser.add_argument('projects', nargs='*', type=Path, help='明确允许扫描的项目根目录，默认不扫描项目')
    parser.add_argument('--no-home', action='store_true', help='跳过全局与个人目录')
    args = parser.parse_args()
    if not args.no_home:
        global_sources()
    for project in args.projects:
        root = Path(os.path.abspath(project.expanduser()))
        if root.resolve() == HOME.resolve() or root.resolve().parent == root.resolve() or not root.is_dir():
            parser.error('请给出具体项目路径，不要选择主目录或磁盘根目录。')
        walk(root)
    print('仅供人工复核。未访问账户、会话或云端；共享结果前请检查路径是否含个人信息。')
