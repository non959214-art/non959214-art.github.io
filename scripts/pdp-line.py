"""سطر صفحة المنتج: نسخة قصيرة من الوصف بتدخل في سطر واحد على الموبايل.

الفكرة: الوصف اللي على الكارت بيفضل زي ما هو، وصفحة المنتج بتاخد نسخة أقصر
(بنقص جملة ورا جملة من الآخر، وبعدين كلمة ورا كلمة) لحد ما تدخل في سطر واحد.
القياس الفعلي بيتم في المتصفح (عرض النص بخط Cairo 13.5px جوه ٣٥٨ بكسل)،
والسكربت ده بيبني المرشّحين ويستقبل نتيجة القياس على شكل سلسلة 0/1.

الاستخدام:
    python3 scripts/pdp-line.py gen                # يبني /tmp/cands.json و /tmp/measure.js
    python3 scripts/pdp-line.py apply <bitmask>    # 1 = لسه طويل، يزوّد خطوة تقصير للمنتج ده
    python3 scripts/pdp-line.py write              # يكتب pdpShort في docs/products.json
    python3 scripts/pdp-line.py reset              # يرجع كل حاجة من الأول
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'docs', 'products.json')
STATE = '/tmp/pdp_state.json'
CANDS = '/tmp/cands.json'
MEASURE = '/tmp/measure.js'

STOP = {
    'في', 'من', 'مع', 'على', 'عن', 'اللي', 'و', 'بس', 'كمان', 'أو', 'إلى', 'عشان',
    'غير', 'كل', 'زي', 'بعد', 'قبل', 'بين', 'عند', 'عليه', 'عليها', 'فيه', 'فيها',
    'منه', 'منها', 'عليهم', 'فيهم', 'أكتر', 'أكثر', 'حوالين', 'حوالي', 'برضه', 'ده', 'دي',
}


def reduce_text(text, level):
    """يقصّر النص.

    level > 0: بيشيل جملة كاملة من الآخر الأول، وبعد كده كلمة كلمة.
    level < 0: بيشيل كلمة ورا كلمة من الآخر من غير ما يشيل جملة كاملة
    (بنستخدمها لو السطر القصير طلع مكرر مع منتج تاني).
    """
    text = text.strip()
    if level == 0:
        return text
    if level < 0:
        words = text.split()
        pops = -level
        while pops > 0 and len(words) > 1:
            words.pop()
            pops -= 1
        while len(words) > 1 and words[-1] in STOP:
            words.pop()
        return ' '.join(words).strip().rstrip('،').strip()
    clauses = [c.strip() for c in text.split('،') if c.strip()]
    pops = level
    while pops > 0 and len(clauses) > 1:
        clauses.pop()
        pops -= 1
    words = '، '.join(clauses).split()
    while pops > 0 and len(words) > 1:
        words.pop()
        pops -= 1
    while len(words) > 1 and words[-1] in STOP:
        words.pop()
    return ' '.join(words).strip().rstrip('،').strip()


# سطور مكتوبة بالإيد للمنتجات اللي السطر الآلي فيها كان بيخلص في نص الكلام
OVERRIDES = {
    'mos-131': 'مطبخ مريح في الحركة، بلمسة بسيطة وشكل مرتب',
    'mos-149': 'مطبخ مريح في الحركة والاستخدام، وشكله مرتب دايماً',
    'mos-151': 'مطبخ مريح في الحركة، تفاصيله بتفرق في الشكل',
    'mos-157': 'مطبخ عملي بواجهات هادية، بيسهل ترتيب الأدوات',
    'mos-737': 'طقم رفوف حائط بلون الخشب بخانات سداسية',
    'mos-748': 'وحدة تلفزيون بباب خشب بيتزحلق ويخفي الرفوف',
    'mos-755': 'وحدة رفوف حائط بشرائح خشب وإضاءة مخفية',
    'mos-763': 'مرآة طولية بشكل موجي مع شماعة خشب بنفس التصميم',
    'mos-782': 'حاجز مشربية خشب بتشكيل مشغول بيفصل المدخل',
    'mos-843': 'مطبخ عملي بواجهات هادية وألوان رايقة وشكل مرتب',
    'mos-853': 'غرفة أطفال بتفاصيل بسيطة، مريحة في اللعب والنوم',
    'mos-860': 'غرفة أطفال عائلية بتستوعب اللعب، بلمسة بسيطة',
    'mos-867': 'غرفة أطفال دافية بلمسة خشب، وبتفضل مرتبة دايماً',
    'mos-869': 'غرفة أطفال دافية بلمسة خشب، وتفاصيلها بتفرق',
    'mos-909': 'ركنة هادية ومريحة للاستخدام اليومي، بتفاصيل بتفرق',
    'mos-920': 'غرفة أطفال بألوان هادية وشكل مرتب، وإحساس بالدفا',
    'mos-1016': 'ركنة مخمل بلون أخضر زيتي بتشانز، ووسايد مريحة',
    'mos-1017': 'ركنة كوردروي كريمي بسرير سحب ودرج تحت القعدة',
    'mos-1018': 'ركنة مخمل رمادي فاتح بخط منحني، شكل واسع',
    'mos-1019': 'ركنة بيج واسعة على شكل U بشرائح خشب',
    'mos-1020': 'ركنة كريمي منحنية على قاعدة دهبي وكرسيين',
    'mos-1021': 'ركنة بوكليه كريمي بقاعدة دهبي، شكل فخم',
    'mos-1022': 'ركنة بوكليه كريمي واسعة على شكل U بقاعدة خشب',
    'mos-1023': 'ركنة كريمي منحنية بقاعدة دهبي ووسايد كتير',
    'mos-1024': 'انتريه بيج منحني بكنبة وكرسيين ووسايد منقوشة',
    'mos-1025': 'انتريه خشب بلون أخضر، كنبة وكرسيين وبوف',
    'mos-1026': 'انتريه مخمل زيتوني غامق بكنبة وكرسيين وأرجل خشب',
    'mos-1027': 'انتريه بوكليه كريمي، كنبة وكرسيين وبوف',
    'mos-1028': 'انتريه بوكليه كريمي بقاعدة خشب داكن وكرسيين',
    'mos-1029': 'انتريه مخمل رمادي بلمسة جلد بني وكرسي دوار',
    'mos-1030': 'انتريه بيج بحواف خشب، كنبتين وكرسيين',
    'mos-1031': 'انتريه بوكليه كريمي بظهر مبطّن وأرجل خشب',
    'mos-1032': 'انتريه منحني رمادي فاتح بطرفين مستديرين',
    'mos-1033': 'سرير خشب بدُرجين تخزين تحت السرير وبظهر عريض',
    'mos-1034': 'غرفة نوم رمادية: سرير وكومودينو ودولاب',
    'mos-1035': 'سرير منجد بيج بإضاءة وأدراج تحت السرير',
    'mos-1036': 'سرير خشب داكن بظهر بإضاءة و٢ كومودينو',
    'mos-1037': 'سرير خشب بني بظهر مقوس و٢ كومودينو',
    'mos-1038': 'سرير منجد أزرق فاتح بظهر مقوس و٢ كومودينو',
    'mos-1039': 'سريرين أطفال بظهر مقوس بلون بمبي وأخضر',
    'mos-1040': 'غرفة أطفال: سريرين بأدراج ومكتب ودولاب',
    'mos-1041': 'سفرة رخام بيضاوية بقاعدة سودا و٦ كراسي',
    'mos-1042': 'سفرة خشب بيضاوية بـ٦ كراسي بوكليه',
    'mos-1043': 'سفرة مستطيلة خشب داكن بـ٦ كراسي بيج',
    'mos-1044': 'مطبخ أزرق فاتح بدواليب زجاج وإضاءة',
    'mos-1045': 'مطبخ رمادي بدواليب خشب وإضاءة مخفية',
    'mos-1046': 'مطبخ بيج بحرف L ودواليب علوية خشب',
}


def line_for(product, level):
    """السطر النهائي: لو المنتج ليه سطر مكتوب بالإيد ناخده، وإلا نقصّر الوصف تلقائياً."""
    if product['id'] in OVERRIDES:
        return OVERRIDES[product['id']]
    return reduce_text(product['short'], level)


def load_state():
    if os.path.exists(STATE):
        with open(STATE, encoding='utf-8') as f:
            return json.load(f)
    return {}


def save_state(state):
    with open(STATE, 'w', encoding='utf-8') as f:
        json.dump(state, f, ensure_ascii=False, indent=0)


def load_products():
    with open(DATA, encoding='utf-8') as f:
        return json.load(f)


def cmd_gen():
    data = load_products()
    state = load_state()
    cands = []
    for p in data['products']:
        level = state.get(p['id'], 0)
        cands.append({'id': p['id'], 'text': line_for(p, level)})
    with open(CANDS, 'w', encoding='utf-8') as f:
        json.dump(cands, f, ensure_ascii=False, indent=0)
    texts = json.dumps([c['text'] for c in cands], ensure_ascii=False)
    js = (
        'const texts = %s;\n'
        'const el = document.querySelector(".pdp-short");\n'
        'const cs = el ? getComputedStyle(el) : null;\n'
        'const box = el ? el.getBoundingClientRect().width : 358;\n'
        'const font = cs ? `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}` : "400 13.5px Cairo, system-ui, sans-serif";\n'
        'const c = document.createElement("canvas").getContext("2d");\n'
        'c.font = font;\n'
        'const budget = box - 6;\n'
        'const bit = texts.map(t => (c.measureText(t).width > budget ? "1" : "0")).join("");\n'
        'return { bit, box: Math.round(box), font, n: texts.length };\n'
    ) % texts
    with open(MEASURE, 'w', encoding='utf-8') as f:
        f.write(js)
    levels = {}
    for c in cands:
        levels[c['id']] = state.get(c['id'], 0)
    print('gen:', len(cands), 'candidates; max level', max(levels.values()) if levels else 0)


def cmd_apply(bit):
    bit = bit.strip()
    data = load_products()
    ids = [p['id'] for p in data['products']]
    if len(bit) != len(ids):
        raise SystemExit(f'bitmask length {len(bit)} != products {len(ids)}')
    state = load_state()
    bumped = 0
    for pid, b in zip(ids, bit):
        if b == '1':
            cur = state.get(pid, 0)
            # المستويات السالبة معناها تقصير كلمة كلمة، فالتقدّم لازم يبعد عن الصفر
            state[pid] = cur - 1 if cur < 0 else cur + 1
            bumped += 1
    save_state(state)
    print('apply: still long =', bumped, '| bumped levels for those products')


def cmd_write():
    data = load_products()
    state = load_state()
    import collections
    changed = 0
    values = {}
    for p in data['products']:
        level = state.get(p['id'], 0)
        line = line_for(p, level)
        values[p['id']] = line
        if line != p['short']:
            p['pdpShort'] = line
            changed += 1
        else:
            p.pop('pdpShort', None)
    dups = [v for v, n in collections.Counter(values.values()).items() if n > 1]
    with open(DATA, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print('write: pdpShort added/changed =', changed, '| duplicate lines =', len(dups))
    for v in dups[:10]:
        print('  DUP:', v, '->', [k for k in values if values[k] == v])


def cmd_dedupe():
    """السطور القصيرة اللي طلعت زي بعض: نخليها تاخد تقصير كلمة كلمة بدل شيل جملة كاملة."""
    data = load_products()
    state = load_state()
    lines = {}
    for p in data['products']:
        lines[p['id']] = line_for(p, state.get(p['id'], 0))
    import collections
    groups = collections.defaultdict(list)
    for pid, line in lines.items():
        groups[line].append(pid)
    fixed = 0
    for line, ids in groups.items():
        if len(ids) < 2:
            continue
        for pid in ids:
            if state.get(pid, 0) >= 0:
                state[pid] = -1
                fixed += 1
    save_state(state)
    print('dedupe: moved to word-by-word trimming =', fixed)


def cmd_reset():
    if os.path.exists(STATE):
        os.remove(STATE)
    print('reset: levels cleared')


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else ''
    if cmd == 'gen':
        cmd_gen()
    elif cmd == 'apply':
        cmd_apply(sys.argv[2])
    elif cmd == 'write':
        cmd_write()
    elif cmd == 'dedupe':
        cmd_dedupe()
    elif cmd == 'reset':
        cmd_reset()
    else:
        raise SystemExit(__doc__)
