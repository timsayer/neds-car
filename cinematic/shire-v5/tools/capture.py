"""Capture Trial 05 through the same timed gameplay as the driving checks."""
import runpy
import sys
from pathlib import Path

if 'shots' not in sys.argv:
    sys.argv.insert(1, 'shots')
runpy.run_path(str(Path(__file__).with_name('test_route.py')), run_name='__main__')
