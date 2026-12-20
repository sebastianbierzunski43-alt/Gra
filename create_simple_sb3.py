import hashlib
import json
import os
import zipfile

OUT = os.path.join(os.path.dirname(__file__), "Brawl_Arena_Simple.sb3")
assets = {}


def add_svg(filename, svg):
    data = svg.encode("utf-8")
    md5 = hashlib.md5(data).hexdigest()
    assets[md5 + ".svg"] = data
    return {
        "name": filename,
        "bitmapResolution": 1,
        "dataFormat": "svg",
        "assetId": md5,
        "md5ext": md5 + ".svg",
        "rotationCenterX": 240,
        "rotationCenterY": 180,
    }


def add_sprite_svg(filename, svg, cx, cy):
    data = svg.encode("utf-8")
    md5 = hashlib.md5(data).hexdigest()
    assets[md5 + ".svg"] = data
    return {
        "name": filename,
        "bitmapResolution": 1,
        "dataFormat": "svg",
        "assetId": md5,
        "md5ext": md5 + ".svg",
        "rotationCenterX": cx,
        "rotationCenterY": cy,
    }


def text_box(name, text, sub):
    return add_svg(name, f"""<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 480 360">
<rect width="480" height="360" fill="#24164a"/>
<circle cx="240" cy="170" r="145" fill="#6a3df0" opacity=".45"/>
<text x="240" y="120" text-anchor="middle" font-family="Arial Black,Arial" font-size="38" fill="#ffd93b" stroke="#14102b" stroke-width="5">{text}</text>
<text x="240" y="188" text-anchor="middle" font-family="Arial,Arial" font-size="20" fill="#ffffff" stroke="#14102b" stroke-width="3">{sub}</text>
</svg>""")


menu = text_box("Menu", "BRAWL ARENA", "1 COLT  |  2 RINGO  |  3 NOVA")
arena = add_svg("Arena", """<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 480 360">
<rect width="480" height="360" fill="#86d65a"/>
<g fill="#74c44f" opacity=".5"><rect x="0" y="40" width="480" height="2"/><rect x="0" y="100" width="480" height="2"/><rect x="0" y="160" width="480" height="2"/><rect x="0" y="220" width="480" height="2"/><rect x="0" y="280" width="480" height="2"/><rect x="40" y="0" width="2" height="360"/><rect x="100" y="0" width="2" height="360"/><rect x="160" y="0" width="2" height="360"/><rect x="220" y="0" width="2" height="360"/><rect x="280" y="0" width="2" height="360"/><rect x="340" y="0" width="2" height="360"/><rect x="400" y="0" width="2" height="360"/></g>
<g fill="#d9964a" stroke="#9a5f24" stroke-width="4"><rect x="55" y="65" width="55" height="55" rx="7"/><rect x="370" y="65" width="55" height="55" rx="7"/><rect x="55" y="240" width="55" height="55" rx="7"/><rect x="370" y="240" width="55" height="55" rx="7"/></g>
<g fill="#35b34a" stroke="#1f8a34" stroke-width="3"><rect x="175" y="48" width="80" height="32" rx="12"/><rect x="225" y="280" width="80" height="32" rx="12"/></g>
<rect width="480" height="360" fill="none" stroke="#4b8f2a" stroke-width="16"/>
</svg>""")
victory = text_box("Victory", "ZWYCIĘSTWO!", "Wszyscy przeciwnicy pokonani")

colt = add_sprite_svg("Colt", """<svg xmlns="http://www.w3.org/2000/svg" width="76" height="76" viewBox="0 0 76 76"><circle cx="38" cy="38" r="28" fill="#2f6bff" stroke="#14102b" stroke-width="5"/><circle cx="38" cy="31" r="17" fill="#f2b988" stroke="#14102b" stroke-width="4"/><path d="M21 23c5-14 29-14 34 0-11-4-23-4-34 0z" fill="#26233a"/><circle cx="31" cy="31" r="3" fill="#fff"/><circle cx="45" cy="31" r="3" fill="#fff"/><rect x="53" y="35" width="19" height="7" rx="3" fill="#d7d7e0" stroke="#14102b" stroke-width="3"/></svg>""", 38, 38)
ringo = add_sprite_svg("Ringo", """<svg xmlns="http://www.w3.org/2000/svg" width="76" height="76" viewBox="0 0 76 76"><circle cx="38" cy="38" r="28" fill="#38c26b" stroke="#14102b" stroke-width="5"/><circle cx="38" cy="31" r="17" fill="#f2c9a0" stroke="#14102b" stroke-width="4"/><path d="M20 23c7-18 31-16 36 2-10-7-25-7-36-2z" fill="#3b2a1a"/><circle cx="31" cy="31" r="3" fill="#fff"/><circle cx="45" cy="31" r="3" fill="#fff"/><rect x="53" y="35" width="19" height="7" rx="3" fill="#bdbdbd" stroke="#14102b" stroke-width="3"/></svg>""", 38, 38)
nova = add_sprite_svg("Nova", """<svg xmlns="http://www.w3.org/2000/svg" width="76" height="76" viewBox="0 0 76 76"><circle cx="38" cy="38" r="28" fill="#ff4fb5" stroke="#14102b" stroke-width="5"/><circle cx="38" cy="31" r="17" fill="#f6f2ea" stroke="#14102b" stroke-width="4"/><path d="M18 25c5-16 31-17 40-2-12-5-27-5-40 2z" fill="#5b3a20"/><circle cx="31" cy="31" r="3" fill="#fff"/><circle cx="45" cy="31" r="3" fill="#fff"/><rect x="53" y="35" width="19" height="7" rx="3" fill="#c98a3a" stroke="#14102b" stroke-width="3"/></svg>""", 38, 38)
enemy = add_sprite_svg("Enemy", """<svg xmlns="http://www.w3.org/2000/svg" width="68" height="68" viewBox="0 0 68 68"><circle cx="34" cy="34" r="27" fill="#ff4b4b" stroke="#14102b" stroke-width="5"/><circle cx="34" cy="29" r="15" fill="#d98a62" stroke="#14102b" stroke-width="4"/><circle cx="27" cy="28" r="4" fill="#fff"/><circle cx="41" cy="28" r="4" fill="#fff"/><path d="M24 42c6 6 14 6 20 0" fill="none" stroke="#14102b" stroke-width="4"/></svg>""", 34, 34)
bullet = add_sprite_svg("Bullet", """<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="8" fill="#ffd93b" stroke="#14102b" stroke-width="4"/><circle cx="11" cy="11" r="2" fill="#fff"/></svg>""", 14, 14)
gem = add_sprite_svg("Gem", """<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44"><path d="M22 3l14 12-14 25L8 15z" fill="#c56bff" stroke="#14102b" stroke-width="4"/><path d="M12 15l10-9 10 9z" fill="#e6aaff"/></svg>""", 22, 22)


class BB:
    def __init__(self):
        self.blocks = {}

    def add(self, opcode, fields=None, inputs=None, next=None, parent=None, top=False, x=0, y=0):
        bid = "b" + hashlib.md5((opcode + str(len(self.blocks))).encode()).hexdigest()[:12]
        obj = {"opcode": opcode, "next": next, "parent": parent, "inputs": inputs or {}, "fields": fields or {}, "shadow": False, "topLevel": top}
        if top:
            obj["x"] = x
            obj["y"] = y
        self.blocks[bid] = obj
        return bid

    def chain(self, parent, opcode, fields=None, inputs=None):
        bid = self.add(opcode, fields, inputs, parent=parent)
        self.blocks[parent]["next"] = bid
        return bid


def value(text):
    return [1, [10, str(text)]]


def menu_value(text):
    return [1, [10, text]]


def reporter(opcode, fields=None, inputs=None):
    bb = None
    return None


def stage_blocks():
    bb = BB()
    start = bb.add("event_whenflagclicked", top=True, x=40, y=40)
    cur = bb.chain(start, "data_setvariableto", {"VARIABLE": ["State", "@state"]}, {"VALUE": value("menu")})
    cur = bb.chain(cur, "data_setvariableto", {"VARIABLE": ["Character", "@character"]}, {"VALUE": value("1")})
    cur = bb.chain(cur, "data_setvariableto", {"VARIABLE": ["Gems", "@gems"]}, {"VALUE": value("0")})
    cur = bb.chain(cur, "data_setvariableto", {"VARIABLE": ["Health", "@health"]}, {"VALUE": value("100")})
    cur = bb.chain(cur, "data_setvariableto", {"VARIABLE": ["Enemies", "@enemies"]}, {"VALUE": value("6")})
    cur = bb.chain(cur, "data_setvariableto", {"VARIABLE": ["Time", "@time"]}, {"VALUE": value("180")})
    cur = bb.chain(cur, "looks_switchbackdropto", inputs={"BACKDROP": menu_value("Menu")})

    forever = bb.chain(cur, "control_forever")
    state_if = bb.add("control_if", inputs={"CONDITION": [2, bb.add("operator_equals", inputs={"OPERAND1": [3, [12, "State", "@state"], [10, ""]], "OPERAND2": value("game")})]}, parent=forever)
    bb.blocks[forever]["inputs"]["SUBSTACK"] = [2, state_if]
    switch = bb.add("looks_switchbackdropto", inputs={"BACKDROP": menu_value("Arena")}, parent=state_if)
    bb.blocks[state_if]["inputs"]["SUBSTACK"] = [2, switch]
    enemy_if = bb.chain(state_if, "control_if", inputs={"CONDITION": [2, bb.add("operator_equals", inputs={"OPERAND1": [3, [12, "Enemies", "@enemies"], [10, ""]], "OPERAND2": value("0")})]})
    win_switch = bb.add("looks_switchbackdropto", inputs={"BACKDROP": menu_value("Victory")}, parent=enemy_if)
    bb.blocks[enemy_if]["inputs"]["SUBSTACK"] = [2, win_switch]
    return bb.blocks


def player_blocks():
    bb = BB()
    start = bb.add("event_whenflagclicked", top=True, x=40, y=40)
    cur = bb.chain(start, "data_setvariableto", {"VARIABLE": ["ShootCooldown", "@shoot"]}, {"VALUE": value("0")})
    cur = bb.chain(cur, "data_setvariableto", {"VARIABLE": ["Character", "@character"]}, {"VALUE": value("1")})
    cur = bb.chain(cur, "motion_gotoxy", inputs={"X": value("-150"), "Y": value("0")})
    cur = bb.chain(cur, "looks_switchcostumeto", inputs={"COSTUME": menu_value("Colt")})
    cur = bb.chain(cur, "looks_hide")

    forever = bb.chain(cur, "control_forever")

    menu_cond = bb.add("operator_equals", inputs={"OPERAND1": [3, [12, "State", "@state"], [10, ""]], "OPERAND2": value("menu")})
    menu_if = bb.add("control_if", inputs={"CONDITION": [2, menu_cond]}, parent=forever)
    bb.blocks[forever]["inputs"]["SUBSTACK"] = [2, menu_if]

    character_cursor = menu_if
    for key, char, costume in (("1", "1", "Colt"), ("2", "2", "Ringo"), ("3", "3", "Nova")):
        key_cond = bb.add("sensing_keypressed", inputs={"KEY_OPTION": menu_value(key)})
        key_if = bb.add("control_if", inputs={"CONDITION": [2, key_cond]}, parent=character_cursor)
        if character_cursor == menu_if:
            bb.blocks[menu_if]["inputs"]["SUBSTACK"] = [2, key_if]
        else:
            bb.blocks[character_cursor]["next"] = key_if
        setchar = bb.add("data_setvariableto", {"VARIABLE": ["Character", "@character"]}, {"VALUE": value(char)}, parent=key_if)
        bb.blocks[key_if]["inputs"]["SUBSTACK"] = [2, setchar]
        setcostume = bb.chain(setchar, "looks_switchcostumeto", inputs={"COSTUME": menu_value(costume)})
        character_cursor = setcostume

    g_cond = bb.add("sensing_keypressed", inputs={"KEY_OPTION": menu_value("g")})
    g_if = bb.add("control_if", inputs={"CONDITION": [2, g_cond]}, parent=character_cursor)
    bb.blocks[character_cursor]["next"] = g_if
    setgame = bb.add("data_setvariableto", {"VARIABLE": ["State", "@state"]}, {"VALUE": value("game")}, parent=g_if)
    bb.blocks[g_if]["inputs"]["SUBSTACK"] = [2, setgame]

    game_cond = bb.add("operator_equals", inputs={"OPERAND1": [3, [12, "State", "@state"], [10, ""]], "OPERAND2": value("game")})
    game_if = bb.add("control_if", inputs={"CONDITION": [2, game_cond]}, parent=menu_if)
    bb.blocks[menu_if]["next"] = game_if
    show = bb.add("looks_show", parent=game_if)
    bb.blocks[game_if]["inputs"]["SUBSTACK"] = [2, show]

    cur = show
    for key, opcode, amount in (("left arrow", "motion_changexby", "-4"), ("right arrow", "motion_changexby", "4"), ("up arrow", "motion_changeyby", "4"), ("down arrow", "motion_changeyby", "-4")):
        cond = bb.add("sensing_keypressed", inputs={"KEY_OPTION": menu_value(key)})
        cif = bb.add("control_if", inputs={"CONDITION": [2, cond]}, parent=cur)
        bb.blocks[cur]["next"] = cif
        change = bb.add(opcode, inputs={"DX": value(amount)} if opcode == "motion_changexby" else {"DY": value(amount)}, parent=cif)
        bb.blocks[cif]["inputs"]["SUBSTACK"] = [2, change]
        cur = change

    point = bb.chain(cur, "motion_pointtowards", inputs={"TOWARDS": menu_value("mouse-pointer")})
    mouse = bb.add("sensing_mousedown")
    shoot_if = bb.add("control_if", inputs={"CONDITION": [2, mouse]}, parent=point)
    bb.blocks[point]["next"] = shoot_if
    clone = bb.add("control_create_clone_of", inputs={"CLONE_OPTION": menu_value("Bullet")}, parent=shoot_if)
    bb.blocks[shoot_if]["inputs"]["SUBSTACK"] = [2, clone]
    bb.chain(clone, "control_wait", inputs={"DURATION": value("0.18")})
    return bb.blocks


def enemy_blocks():
    bb = BB()
    start = bb.add("event_whenflagclicked", top=True, x=40, y=40)
    cur = bb.chain(start, "looks_hide")
    repeat = bb.chain(cur, "control_repeat", inputs={"TIMES": value("6")})

    create_placeholder = bb.add("control_create_clone_of", inputs={"CLONE_OPTION": menu_value("_myself_")}, parent=repeat)
    bb.blocks[repeat]["inputs"]["SUBSTACK"] = [2, create_placeholder]

    clone_start = bb.add("control_start_as_clone", top=True, x=40, y=180)
    cur = bb.chain(clone_start, "motion_goto", inputs={"TO": menu_value("random position")})
    cur = bb.chain(cur, "looks_show")
    cur = bb.chain(cur, "looks_setsizeto", inputs={"SIZE": value("68")})
    forever = bb.chain(cur, "control_forever")

    point = bb.add("motion_pointtowards", inputs={"TOWARDS": menu_value("Player")}, parent=forever)
    bb.blocks[forever]["inputs"]["SUBSTACK"] = [2, point]
    move = bb.chain(point, "motion_movesteps", inputs={"STEPS": value("1.2")})

    bullet_touch = bb.add("sensing_touchingobject", inputs={"TOUCHINGOBJECT": menu_value("Bullet")})
    hit_if = bb.add("control_if", inputs={"CONDITION": [2, bullet_touch]}, parent=move)
    bb.blocks[move]["next"] = hit_if
    setx = bb.chain(hit_if, "data_setvariableto", {"VARIABLE": ["GemX", "@gemx"]}, {"VALUE": [3, bb.add("motion_xposition"), [10, "0"]]})
    sety = bb.chain(setx, "data_setvariableto", {"VARIABLE": ["GemY", "@gemy"]}, {"VALUE": [3, bb.add("motion_yposition"), [10, "0"]]})
    dec = bb.chain(sety, "data_changevariableby", {"VARIABLE": ["Enemies", "@enemies"]}, {"VALUE": value("-1")})
    create_gem = bb.chain(dec, "control_create_clone_of", inputs={"CLONE_OPTION": menu_value("Gem")})
    delete = bb.chain(create_gem, "control_delete_this_clone")
    bb.blocks[hit_if]["inputs"]["SUBSTACK"] = [2, setx]

    player_touch = bb.add("sensing_touchingobject", inputs={"TOUCHINGOBJECT": menu_value("Player")})
    damage_if = bb.add("control_if", inputs={"CONDITION": [2, player_touch]}, parent=hit_if)
    bb.blocks[hit_if]["next"] = damage_if
    damage = bb.add("data_changevariableby", {"VARIABLE": ["Health", "@health"]}, {"VALUE": value("-10")}, parent=damage_if)
    bb.blocks[damage_if]["inputs"]["SUBSTACK"] = [2, damage]
    bb.chain(damage, "control_wait", inputs={"DURATION": value("0.8")})
    return bb.blocks


def bullet_blocks():
    bb = BB()
    start = bb.add("event_whenflagclicked", top=True, x=40, y=40)
    cur = bb.chain(start, "looks_hide")
    clone_start = bb.add("control_start_as_clone", top=True, x=40, y=180)
    cur = bb.chain(clone_start, "motion_goto", inputs={"TO": menu_value("Player")})
    cur = bb.chain(cur, "motion_pointtowards", inputs={"TOWARDS": menu_value("mouse-pointer")})
    cur = bb.chain(cur, "looks_show")
    cur = bb.chain(cur, "looks_setsizeto", inputs={"SIZE": value("70")})
    repeat = bb.chain(cur, "control_repeat", inputs={"TIMES": value("38")})
    move = bb.add("motion_movesteps", inputs={"STEPS": value("11")}, parent=repeat)
    bb.blocks[repeat]["inputs"]["SUBSTACK"] = [2, move]
    edge = bb.add("operator_or", inputs={
        "OPERAND1": [2, bb.add("sensing_touchingobject", inputs={"TOUCHINGOBJECT": menu_value("_edge_")})],
        "OPERAND2": [2, bb.add("sensing_touchingobject", inputs={"TOUCHINGOBJECT": menu_value("Enemy")})],
    })
    cif = bb.add("control_if", inputs={"CONDITION": [2, edge]}, parent=move)
    bb.blocks[move]["next"] = cif
    delete = bb.add("control_delete_this_clone", parent=cif)
    bb.blocks[cif]["inputs"]["SUBSTACK"] = [2, delete]
    end = bb.chain(cif, "control_wait", inputs={"DURATION": value("0.01")})
    bb.chain(end, "control_delete_this_clone")
    return bb.blocks


def gem_blocks():
    bb = BB()
    start = bb.add("event_whenflagclicked", top=True, x=40, y=40)
    cur = bb.chain(start, "looks_hide")
    clone_start = bb.add("control_start_as_clone", top=True, x=40, y=180)
    cur = bb.chain(clone_start, "motion_gotoxy", inputs={"X": [3, [12, "GemX", "@gemx"], [10, "0"]], "Y": [3, [12, "GemY", "@gemy"], [10, "0"]]})
    cur = bb.chain(cur, "looks_show")
    cur = bb.chain(cur, "looks_setsizeto", inputs={"SIZE": value("65")})
    forever = bb.chain(cur, "control_forever")
    touch = bb.add("sensing_touchingobject", inputs={"TOUCHINGOBJECT": menu_value("Player")})
    cif = bb.add("control_if", inputs={"CONDITION": [2, touch]}, parent=forever)
    bb.blocks[forever]["inputs"]["SUBSTACK"] = [2, cif]
    change = bb.chain(cif, "data_changevariableby", {"VARIABLE": ["Gems", "@gems"]}, {"VALUE": value("1")})
    hide = bb.chain(change, "looks_hide")
    bb.chain(hide, "control_delete_this_clone")
    return bb.blocks


variables = {
    "@state": ["State", "menu"],
    "@character": ["Character", 1],
    "@gems": ["Gems", 0],
    "@health": ["Health", 100],
    "@enemies": ["Enemies", 6],
    "@time": ["Time", 180],
    "@shoot": ["ShootCooldown", 0],
    "@gemx": ["GemX", 0],
    "@gemy": ["GemY", 0],
}


def target(name, costumes, blocks, stage=False, x=0, y=0, layer=1):
    if stage:
        return {
            "isStage": True, "name": "Stage", "variables": variables, "lists": {}, "broadcasts": {},
            "blocks": blocks, "comments": {}, "currentCostume": 0, "costumes": costumes, "sounds": [],
            "volume": 100, "layerOrder": 0, "tempo": 60, "videoTransparency": 50, "videoState": "on",
            "textToSpeechLanguage": None,
        }
    return {
        "isStage": False, "name": name, "variables": {}, "lists": {}, "broadcasts": {},
        "blocks": blocks, "comments": {}, "currentCostume": 0, "costumes": costumes, "sounds": [],
        "volume": 100, "layerOrder": layer, "visible": True, "x": x, "y": y, "size": 75,
        "direction": 90, "draggable": False, "rotationStyle": "all around",
    }


project = {
    "targets": [
        target("Stage", [menu, arena, victory], stage_blocks(), stage=True),
        target("Player", [colt, ringo, nova], player_blocks(), x=-150, y=0, layer=5),
        target("Enemy", [enemy], enemy_blocks(), x=150, y=70, layer=3),
        target("Bullet", [bullet], bullet_blocks(), x=-150, y=0, layer=4),
        target("Gem", [gem], gem_blocks(), x=0, y=0, layer=2),
    ],
    "monitors": [],
    "extensions": [],
    "meta": {"semver": "3.0.0", "vm": "0.2.0", "agent": "Brawl-Arena-Simple-Generator"},
}

with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("project.json", json.dumps(project, ensure_ascii=False))
    for md5ext, data in assets.items():
        z.writestr(md5ext, data)

print(OUT)
