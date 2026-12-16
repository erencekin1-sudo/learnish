import re


def parse_answer_key(text):
    """{test_no: [10 letters]} from 'TEST n  1.D 2.C ...' rows."""
    keys = {}
    for m in re.finditer(r'TEST\s+(\d+)((?:\s+\d+\.[A-D])+)', text):
        pairs = re.findall(r'(\d+)\.([A-D])', m.group(2))
        if [int(n) for n, _ in pairs] != list(range(1, 11)):
            raise ValueError(f'TEST {m.group(1)}: expected answers 1..10, got {pairs}')
        keys[int(m.group(1))] = [l for _, l in pairs]
    return keys


def theme_of(test_no):
    if not 1 <= test_no <= 80:
        raise ValueError(f'test_no out of range: {test_no}')
    return (test_no - 1) // 10 + 1
