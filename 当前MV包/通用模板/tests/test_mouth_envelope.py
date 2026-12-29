import importlib.util
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
import unittest
import wave

SCRIPT = Path(__file__).resolve().parents[1] / 'cli' / 'mouth_envelope.py'
spec = importlib.util.spec_from_file_location('mouth_envelope', SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class MouthEnvelopeTest(unittest.TestCase):
    def write_wav(self, path, width=2):
        with wave.open(str(path), 'wb') as f:
            f.setparams((2, width, 8000, 0, 'NONE', 'not compressed'))
            if width == 2:
                # 40ms silence then 40ms opposite-polarity stereo.
                f.writeframes(b'\x00' * 320 * 4 + b''.join(struct.pack('<hh', 12000, -12000) for _ in range(320)))
            else:
                f.writeframes(b'\x80' * 640)

    def test_silence_antiphase_and_offset(self):
        with tempfile.TemporaryDirectory() as d:
            source = Path(d) / 'input.wav'
            self.write_wav(source)
            cues = module.envelope(source, offset=.5)
            self.assertEqual(cues, [{'start': .5, 'end': .54, 'open': 0}, {'start': .54, 'end': .58, 'open': 1}])
            self.assertEqual(cues, module.envelope(source, offset=.5))

    def test_wrong_sample_width_rejected(self):
        with tempfile.TemporaryDirectory() as d:
            source = Path(d) / 'input.wav'
            self.write_wav(source, 1)
            with self.assertRaisesRegex(ValueError, 'PCM16'):
                module.envelope(source)
            for settings in ({'window': 0}, {'offset': float('nan')}, {'floor': -1}):
                with self.assertRaises(ValueError):
                    module.envelope(source, **settings)

    def test_source_and_existing_output_protected(self):
        with tempfile.TemporaryDirectory() as d:
            source, output = Path(d) / 'input.wav', Path(d) / 'cues.json'
            self.write_wav(source)
            before = source.read_bytes()
            r = subprocess.run([sys.executable, str(SCRIPT), str(source), str(source)], capture_output=True)
            self.assertNotEqual(r.returncode, 0)
            self.assertEqual(source.read_bytes(), before)
            output.write_text('keep')
            r = subprocess.run([sys.executable, str(SCRIPT), str(source), str(output)], capture_output=True)
            self.assertNotEqual(r.returncode, 0)
            self.assertEqual(output.read_text(), 'keep')


if __name__ == '__main__':
    unittest.main()
