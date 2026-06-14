// ─── Game Data extracted from remixed-482a04b1.tsx ───────────────────────────

const GAME_RACES = [
  { id: "human", name: "Human", icon: "👤", desc: "หลากหลาย ปรับตัวเก่ง", bonuses: { STR:1,DEX:1,CON:1,INT:1,WIS:1,CHA:1 }, traits: ["Extra Language", "+1 ทุก Ability Score"] },
  { id: "elf", name: "Elf", icon: "🧝", desc: "ว่องไว มีเสน่ห์ มีอายุยืน", bonuses: { DEX:2 }, traits: ["Darkvision 60ft", "Fey Ancestry", "Trance", "+2 DEX"] },
  { id: "dwarf", name: "Dwarf", icon: "⛏️", desc: "แข็งแกร่ง อึด ทนทาน", bonuses: { CON:2 }, traits: ["Darkvision 60ft", "Dwarven Resilience", "Stonecunning", "+2 CON"] },
  { id: "halfling", name: "Halfling", icon: "🍀", desc: "โชคดี กล้าหาญ ขี้เล่น", bonuses: { DEX:2 }, traits: ["Lucky", "Brave", "Nimble", "+2 DEX"] },
  { id: "gnome", name: "Gnome", icon: "🔬", desc: "ฉลาด มีไหวพริบ สนุกสนาน", bonuses: { INT:2 }, traits: ["Darkvision 60ft", "Gnome Cunning", "+2 INT"] },
  { id: "tiefling", name: "Tiefling", icon: "😈", desc: "ลูกหลานซาตาน มีพลังมืด", bonuses: { INT:1,CHA:2 }, traits: ["Darkvision 60ft", "Hellish Resistance", "Infernal Legacy", "+1 INT +2 CHA"] },
  { id: "dragonborn", name: "Dragonborn", icon: "🐉", desc: "ลูกหลานมังกร มีพลังลมหายใจ", bonuses: { STR:2,CHA:1 }, traits: ["Draconic Ancestry", "Breath Weapon", "Damage Resistance", "+2 STR +1 CHA"] },
  { id: "half-elf", name: "Half-Elf", icon: "🌗", desc: "ลูกครึ่งเอลฟ์ มีเสน่ห์สูง", bonuses: { CHA:2 }, traits: ["Darkvision 60ft", "Fey Ancestry", "Skill Versatility", "+2 CHA +1×2"] },
  { id: "half-orc", name: "Half-Orc", icon: "💪", desc: "ลูกครึ่งออร์ค แข็งแกร่งดุดัน", bonuses: { STR:2,CON:1 }, traits: ["Darkvision 60ft", "Relentless Endurance", "Savage Attacks", "+2 STR +1 CON"] },
  { id: "aasimar", name: "Aasimar", icon: "😇", desc: "ลูกหลานเทพ แสงสวรรค์อยู่ในตัว", bonuses: { WIS:1,CHA:2 }, traits: ["Darkvision 60ft", "Celestial Resistance", "Healing Hands", "+1 WIS +2 CHA"] },
  { id: "tabaxi", name: "Tabaxi", icon: "🐱", desc: "มนุษย์แมวผู้อยากรู้อยากเห็น", bonuses: { DEX:2,CHA:1 }, traits: ["Darkvision 60ft", "Feline Agility", "Cat's Claws", "+2 DEX +1 CHA"] },
  { id: "warforged", name: "Warforged", icon: "🤖", desc: "หุ่นยนต์สงครามผู้มีจิตวิญญาณ", bonuses: { CON:2,STR:1 }, traits: ["Constructed Resilience", "Integrated Protection", "Sentry's Rest", "+2 CON +1 STR"] },
];

const GAME_CLASSES = [
  { id: "fighter", name: "Fighter", icon: "⚔️", role: "Martial", hitDie: "d10", desc: "นักรบผู้เชี่ยวชาญทุกอาวุธ", primary: ["STR","DEX"], saves: ["STR","CON"], spellcaster: false, spellAbility: null,
    statTip: { priority: ["STR หรือ DEX","CON"], standard: {STR:15,DEX:13,CON:14,INT:8,WIS:12,CHA:10}, note:"เน้น STR สำหรับ melee หรือ DEX สำหรับ archer/finesse — CON สูงเพื่อ HP เยอะ — Second Wind ฟื้นเลือดได้เองทุก Short Rest" } },
  { id: "wizard", name: "Wizard", icon: "🧙", role: "Arcane Caster", hitDie: "d6", desc: "จอมเวทย์ผู้เชี่ยวชาญคาถาลึกลับ", primary: ["INT"], saves: ["INT","WIS"], spellcaster: true, spellAbility: "INT",
    statTip: { priority: ["INT","CON","DEX"], standard: {STR:8,DEX:14,CON:14,INT:15,WIS:12,CHA:10}, note:"INT คือทุกอย่างของ Wizard — Spell DC, Attack Bonus, Arcane Recovery — CON ช่วย Concentration spell ไม่หลุด" } },
  { id: "rogue", name: "Rogue", icon: "🗡️", role: "Skill Expert", hitDie: "d8", desc: "โจรผู้เชี่ยวชาญการลอบโจมตี", primary: ["DEX"], saves: ["DEX","INT"], spellcaster: false, spellAbility: null,
    statTip: { priority: ["DEX","CON","INT"], standard: {STR:8,DEX:15,CON:14,INT:13,WIS:12,CHA:10}, note:"DEX ใช้ทั้ง attack, damage, AC และ Stealth — Sneak Attack เพิ่ม 1d6 ต่อ 2 level — Expertise สองทักษะ" } },
  { id: "cleric", name: "Cleric", icon: "✨", role: "Divine Caster", hitDie: "d8", desc: "นักบวชผู้รับพลังจากเทพเจ้า", primary: ["WIS"], saves: ["WIS","CHA"], spellcaster: true, spellAbility: "WIS",
    statTip: { priority: ["WIS","CON","STR"], standard: {STR:14,DEX:8,CON:14,INT:10,WIS:15,CHA:12}, note:"WIS คือแหล่งพลังของ Cleric — Channel Divinity ใช้ได้ทุก Short Rest — สามารถเป็นได้ทั้ง healer และ damage dealer" } },
  { id: "ranger", name: "Ranger", icon: "🏹", role: "Martial + Caster", hitDie: "d10", desc: "นักล่าผู้เชี่ยวชาญป่าและธรรมชาติ", primary: ["DEX","WIS"], saves: ["STR","DEX"], spellcaster: true, spellAbility: "WIS",
    statTip: { priority: ["DEX","WIS","CON"], standard: {STR:8,DEX:15,CON:14,INT:10,WIS:13,CHA:12}, note:"DEX สำหรับยิงธนูและ AC — WIS ส่งผลต่อ spell DC — Favored Enemy และ Natural Explorer ให้ bonus ในป่า" } },
  { id: "paladin", name: "Paladin", icon: "🛡️", role: "Martial + Divine", hitDie: "d10", desc: "อัศวินศักดิ์สิทธิ์ผู้สาบานต่อเทพ", primary: ["STR","CHA"], saves: ["WIS","CHA"], spellcaster: true, spellAbility: "CHA",
    statTip: { priority: ["STR","CHA","CON"], standard: {STR:15,DEX:8,CON:14,INT:10,WIS:12,CHA:13}, note:"STR สำหรับต่อสู้ — CHA เพิ่มพลัง Aura of Protection (สำคัญมาก!) — Divine Smite ใช้ slot เพิ่ม 2d8 radiant ต่อ hit" } },
  { id: "barbarian", name: "Barbarian", icon: "🪓", role: "Martial", hitDie: "d12", desc: "นักรบป่าเถื่อนผู้มี Rage", primary: ["STR"], saves: ["STR","CON"], spellcaster: false, spellAbility: null,
    statTip: { priority: ["STR","CON","DEX"], standard: {STR:15,DEX:13,CON:14,INT:8,WIS:12,CHA:10}, note:"STR และ CON สูงสุด — ระหว่าง Rage ใช้ CON แทน AC (Unarmored Defense) — Rage ให้ resistance ต่อ physical damage" } },
  { id: "bard", name: "Bard", icon: "🎶", role: "Support + Caster", hitDie: "d8", desc: "นักดนตรีผู้มีพลังเวทย์แห่งดนตรี", primary: ["CHA"], saves: ["DEX","CHA"], spellcaster: true, spellAbility: "CHA",
    statTip: { priority: ["CHA","DEX","CON"], standard: {STR:8,DEX:14,CON:14,INT:10,WIS:12,CHA:15}, note:"CHA คือทุกอย่าง — Bardic Inspiration ให้ 1d6 ให้ ally ทุก Short Rest — Jack of All Trades เพิ่มครึ่ง proficiency ทุกทักษะ" } },
  { id: "druid", name: "Druid", icon: "🌿", role: "Divine Caster", hitDie: "d8", desc: "นักธรรมชาติผู้แปลงร่างได้", primary: ["WIS"], saves: ["INT","WIS"], spellcaster: true, spellAbility: "WIS",
    statTip: { priority: ["WIS","CON","DEX"], standard: {STR:8,DEX:14,CON:14,INT:10,WIS:15,CHA:12}, note:"WIS สูงสุด — Wild Shape แปลงร่างเป็นสัตว์ใช้ค่า STR/DEX/CON ของสัตว์แทน — ไม่สวมเกราะโลหะได้" } },
  { id: "warlock", name: "Warlock", icon: "🌑", role: "Arcane Caster", hitDie: "d8", desc: "ผู้ทำสัญญากับสิ่งมืด", primary: ["CHA"], saves: ["WIS","CHA"], spellcaster: true, spellAbility: "CHA",
    statTip: { priority: ["CHA","CON","DEX"], standard: {STR:8,DEX:14,CON:13,INT:10,WIS:12,CHA:15}, note:"CHA ส่งผลต่อทุก spell — slot น้อยแต่คืนทุก Short Rest! — Eldritch Blast + Invocations ทำให้แข็งแกร่งมาก" } },
  { id: "sorcerer", name: "Sorcerer", icon: "💫", role: "Arcane Caster", hitDie: "d6", desc: "จอมเวทย์ผู้มีพลังธาตุในสายเลือด", primary: ["CHA"], saves: ["CON","CHA"], spellcaster: true, spellAbility: "CHA",
    statTip: { priority: ["CHA","CON","DEX"], standard: {STR:8,DEX:14,CON:14,INT:10,WIS:12,CHA:15}, note:"CHA คือ Spell DC และ attack — Metamagic ดัดแปลง spell ได้ (Quicken, Twin, Subtle) — Sorcery Points คืนทุก Long Rest" } },
  { id: "monk", name: "Monk", icon: "🥋", role: "Martial", hitDie: "d8", desc: "นักพรตผู้เชี่ยวชาญศิลปะการต่อสู้ด้วยมือเปล่า", primary: ["DEX","WIS"], saves: ["STR","DEX"], spellcaster: false, spellAbility: null,
    statTip: { priority: ["DEX","WIS","CON"], standard: {STR:8,DEX:15,CON:14,INT:10,WIS:13,CHA:10}, note:"DEX สำหรับโจมตีและ AC — WIS เพิ่ม AC (Unarmored Defense = 10+DEX+WIS) — Ki Points ใช้ Flurry of Blows, Patient Defense, Step of the Wind" } },
];

const GAME_SPELL_DATA = {
  wizard: {
    cantrips: [
      { id:"firebolt", name:"Fire Bolt", icon:"🔥", school:"Evocation", range:"120ft", desc:"ยิงลูกไฟใส่เป้าหมาย", detail:"Ranged spell attack ระยะ 120 ฟุต ทำ 1d10 fire damage" },
      { id:"magehand", name:"Mage Hand", icon:"🖐️", school:"Conjuration", range:"30ft", desc:"เรียกมือผีลอยได้ 1 นาที", detail:"สร้างมือผีในระยะ 30 ฟุต ใช้หยิบของ เปิดประตู กดกลไก" },
      { id:"prestidigitation", name:"Prestidigitation", icon:"✨", school:"Transmutation", range:"10ft", desc:"เวทย์ลูกเล่นเบาๆ หลากหลาย", detail:"ทำกลไฟเล็กๆ ทำความสะอาด สร้างเสียง กลิ่น รส" },
      { id:"minorillusion", name:"Minor Illusion", icon:"🎭", school:"Illusion", range:"30ft", desc:"สร้างภาพหรือเสียงลวงตา", detail:"สร้าง illusion เสียงหรือภาพนิ่งขนาด 5 ฟุต" },
      { id:"shockinggrasp", name:"Shocking Grasp", icon:"⚡", school:"Evocation", range:"Touch", desc:"ไฟฟ้า สัมผัส ป้องกัน reaction", detail:"สัมผัสศัตรู ทำ 1d8 lightning damage + ป้องกัน reaction" },
      { id:"rayoffrost", name:"Ray of Frost", icon:"❄️", school:"Evocation", range:"60ft", desc:"ยิงลำแสงน้ำแข็ง ชะลอศัตรู", detail:"1d8 cold damage — ลดความเร็วศัตรู 10 ฟุต" },
      { id:"poisonspray", name:"Poison Spray", icon:"☠️", school:"Conjuration", range:"10ft", desc:"พ่นพิษ damage สูงสุดใน cantrip", detail:"CON save — 1d12 poison damage ถ้าล้มเหลว" },
      { id:"chill_touch", name:"Chill Touch", icon:"💀", school:"Necromancy", range:"120ft", desc:"มือผีป้องกันการฟื้น HP", detail:"1d8 necrotic — ป้องกันเป้าหมายรับ HP ไม่ได้ 1 รอบ" },
    ],
    level1: [
      { id:"magicmissile", name:"Magic Missile", icon:"🎯", school:"Evocation", range:"120ft", desc:"3 ลูกดาวแม่นยำ ไม่มีพลาด", detail:"ยิง 3 ลูก แต่ละลูกทำ 1d4+1 force damage — ไม่ต้องทอย attack roll" },
      { id:"sleep", name:"Sleep", icon:"💤", school:"Enchantment", range:"90ft", desc:"ทำให้กลุ่มศัตรูหลับ", detail:"ทอย 5d8 แล้วเปรียบกับ HP ของศัตรู — ศัตรู HP น้อยสุดหลับก่อน" },
      { id:"burninghands", name:"Burning Hands", icon:"🔥", school:"Evocation", range:"15ft cone", desc:"พ่นไฟเป็นแนวกว้าง", detail:"ไฟ cone 15 ฟุต ทำ 3d6 fire damage — DEX save ได้ครึ่ง" },
      { id:"charmeperson", name:"Charm Person", icon:"💖", school:"Enchantment", range:"30ft", desc:"ทำให้คนมองว่าคุณเป็นมิตร", detail:"WIS save — มองคุณเป็น friendly acquaintance 1 ชั่วโมง" },
      { id:"detectmagic", name:"Detect Magic", icon:"🔮", school:"Divination", range:"Self", desc:"รับรู้เวทย์รอบข้าง ritual ได้", detail:"ระยะ 30 ฟุต รับรู้ตำแหน่ง magic ทั้งหมด — ritual cast ได้" },
      { id:"shield", name:"Shield", icon:"🛡️", school:"Abjuration", range:"Self", desc:"Reaction +5 AC จนถึงเทิร์นถัดไป", detail:"Reaction ตอนโดน attack — +5 AC ป้องกัน Magic Missile ด้วย" },
      { id:"thunderwave", name:"Thunderwave", icon:"💥", school:"Evocation", range:"15ft cube", desc:"คลื่นระเบิดผลักศัตรูออก", detail:"15 ฟุต cube รอบตัว ทำ 2d8 thunder damage + ผลักออก 10 ฟุต" },
      { id:"identify", name:"Identify", icon:"🔍", school:"Divination", range:"Touch", desc:"ระบุ property ของ magic item", detail:"รู้คุณสมบัติ spell และ magic item ทั้งหมด — ritual cast ได้" },
      { id:"mage_armor", name:"Mage Armor", icon:"🧥", school:"Abjuration", range:"Touch", desc:"AC 13+DEX นาน 8 ชั่วโมง", detail:"ให้ AC = 13+DEX modifier นาน 8 ชั่วโมง — ต้องไม่ใส่เกราะ" },
      { id:"find_familiar", name:"Find Familiar", icon:"🦉", school:"Conjuration", range:"10ft", desc:"เรียกสัตว์ดูแลและส่งสายตา", detail:"ritual — เรียก familiar (owl, cat...) — ส่งสายตาผ่าน familiar ได้" },
    ],
  },
  cleric: {
    cantrips: [
      { id:"sacredflame", name:"Sacred Flame", icon:"🕯️", school:"Evocation", range:"60ft", desc:"เปลวเพลิงศักดิ์สิทธิ์จากฟ้า", detail:"DEX save — 1d8 radiant damage — ไม่รับประโยชน์จาก cover" },
      { id:"guidance", name:"Guidance", icon:"🌟", school:"Divination", range:"Touch", desc:"เพิ่ม 1d4 ให้ ability check", detail:"concentration 1 นาที เพิ่ม 1d4 ให้ ability check ได้ครั้งนึง" },
      { id:"light", name:"Light", icon:"💡", school:"Evocation", range:"Touch", desc:"วัตถุส่องแสง 20 ฟุต 1 ชั่วโมง", detail:"วัตถุส่องแสงรัศมี 20 ฟุต นาน 1 ชั่วโมง" },
      { id:"thaumaturgy", name:"Thaumaturgy", icon:"🔊", school:"Transmutation", range:"30ft", desc:"แสดงปาฏิหาริย์เล็กน้อย", detail:"เสียงดังขึ้น 3 เท่า เปลี่ยนสีตา สร้างเสียงฟ้าร้อง — ดี roleplay" },
      { id:"resistance", name:"Resistance", icon:"🛡️", school:"Abjuration", range:"Touch", desc:"เพิ่ม 1d4 ให้ saving throw", detail:"concentration 1 นาที เพิ่ม 1d4 ให้ saving throw ได้ครั้งนึง" },
      { id:"toll_the_dead", name:"Toll the Dead", icon:"🔔", school:"Necromancy", range:"60ft", desc:"ระฆังมรณะ — damage สูงถ้าบาดเจ็บ", detail:"WIS save — 1d8 necrotic — เพิ่มเป็น 1d12 ถ้าเป้า HP ไม่เต็ม" },
    ],
    level1: [
      { id:"curewounds", name:"Cure Wounds", icon:"💚", school:"Evocation", range:"Touch", desc:"รักษา HP ด้วยการสัมผัส", detail:"รักษา 1d8+WIS modifier HP — เพิ่ม 1d8 ต่อ slot สูงขึ้น" },
      { id:"healingword", name:"Healing Word", icon:"🎵", school:"Evocation", range:"60ft", desc:"รักษา HP ระยะไกล Bonus Action!", detail:"Bonus action! รักษา 1d4+WIS HP ระยะ 60 ฟุต — ยืดหยุ่นมาก" },
      { id:"bless", name:"Bless", icon:"✨", school:"Enchantment", range:"30ft", desc:"+1d4 attack และ save ให้ 3 คน", detail:"3 สิ่งมีชีวิต ได้ +1d4 บน attack roll และ saving throw — concentration 1 นาที" },
      { id:"shieldoffaith", name:"Shield of Faith", icon:"🛡️", school:"Abjuration", range:"60ft", desc:"+2 AC ให้ ally ตลอด 10 นาที", detail:"bonus action — +2 AC นาน 10 นาที concentration" },
      { id:"command", name:"Command", icon:"📢", school:"Enchantment", range:"60ft", desc:"สั่ง 1 คำ บังคับศัตรู 1 รอบ", detail:"WIS save — สั่ง Flee, Grovel, Halt, Drop, Approach" },
      { id:"inflictwounds", name:"Inflict Wounds", icon:"💀", school:"Necromancy", range:"Touch", desc:"สัมผัสทำ 3d10 necrotic", detail:"Melee spell attack สัมผัสศัตรู ทำ 3d10 necrotic damage" },
      { id:"guiding_bolt", name:"Guiding Bolt", icon:"☀️", school:"Evocation", range:"120ft", desc:"ยิงแสงเทพ ทำให้ ally ได้ adv", detail:"4d6 radiant — เป้าหมายถัดไปที่โจมตีเขาได้ advantage" },
    ],
  },
  druid: {
    cantrips: [
      { id:"druidcraft", name:"Druidcraft", icon:"🌸", school:"Transmutation", range:"30ft", desc:"ปาฏิหาริย์ธรรมชาติเล็กๆ", detail:"ทำนายอากาศ ทำให้ดอกไม้บาน จุดเทียน" },
      { id:"shillelagh", name:"Shillelagh", icon:"🪵", school:"Transmutation", range:"Self", desc:"ไม้กระบองเวทย์ใช้ WIS โจมตี", detail:"Bonus action — ไม้ใช้ WIS แทน STR สำหรับ attack และ damage 1d8+WIS" },
      { id:"thornwhip", name:"Thorn Whip", icon:"🌿", school:"Transmutation", range:"30ft", desc:"แส้หนามดึงศัตรูเข้า 10 ฟุต", detail:"Melee spell attack — 1d6 piercing — ดึงศัตรูเข้าหา 10 ฟุต" },
      { id:"produce_flame", name:"Produce Flame", icon:"🔥", school:"Conjuration", range:"30ft", desc:"เปลวไฟส่องแสงหรือขว้างได้", detail:"ถือเปลวไฟ 10 นาที ส่องแสง 10 ฟุต หรือขว้างเป็น ranged attack ทำ 1d8" },
    ],
    level1: [
      { id:"entangle", name:"Entangle", icon:"🌱", school:"Conjuration", range:"90ft", desc:"เถาวัลย์รัดศัตรูในพื้นที่", detail:"พื้นที่ 20 ฟุต เต็มไปด้วยเถาวัลย์ — STR save หรือ restrained — concentration 1 นาที" },
      { id:"faefire", name:"Faerie Fire", icon:"🧚", school:"Evocation", range:"60ft", desc:"เรืองแสง ทำให้โดน advantage", detail:"DEX save — เรืองแสง ไม่สามารถ invisible ได้ — attack โดน advantage" },
      { id:"healingword_d", name:"Healing Word", icon:"🎵", school:"Evocation", range:"60ft", desc:"รักษา HP ระยะไกล bonus action", detail:"Bonus action รักษา 1d4+WIS HP ระยะ 60 ฟุต" },
      { id:"thunderwave_d", name:"Thunderwave", icon:"💥", school:"Evocation", range:"15ft cube", desc:"ระเบิดผลักศัตรูออก", detail:"cube 15 ฟุต รอบตัว — 2d8 thunder damage + ผลัก 10 ฟุต" },
      { id:"speak_with_animals", name:"Speak with Animals", icon:"🐺", school:"Divination", range:"Self", desc:"คุยกับสัตว์ได้ 10 นาที ritual", detail:"ritual — คุยกับสัตว์ได้ 10 นาที — ดี roleplay และ scouting" },
    ],
  },
  warlock: {
    cantrips: [
      { id:"eldritch", name:"Eldritch Blast", icon:"🌑", school:"Evocation", range:"120ft", desc:"ยิงลำแสง force — cantrip ดีที่สุด", detail:"Ranged spell attack ทำ 1d10 force damage — Invocations ปรับแต่งได้" },
      { id:"minorillusion_w", name:"Minor Illusion", icon:"🎭", school:"Illusion", range:"30ft", desc:"สร้างภาพหรือเสียงลวงตา", detail:"สร้าง illusion เสียงหรือภาพนิ่งขนาด 5 ฟุต" },
      { id:"chill_touch_w", name:"Chill Touch", icon:"💀", school:"Necromancy", range:"120ft", desc:"ป้องกันการฟื้น HP ของเป้าหมาย", detail:"1d8 necrotic — ป้องกันเป้าหมายรับ HP ไม่ได้ 1 รอบ" },
      { id:"magehand_w", name:"Mage Hand", icon:"🖐️", school:"Conjuration", range:"30ft", desc:"มือผีลอย utility อเนกประสงค์", detail:"มือผีในระยะ 30 ฟุต หยิบของ เปิดประตู กดกลไก" },
    ],
    level1: [
      { id:"armordagatha", name:"Armor of Agathys", icon:"❄️", school:"Abjuration", range:"Self", desc:"Temp HP + cold damage ตอบโต้", detail:"ได้ 5 temporary HP — ถ้าศัตรูตีโดน ทำ 5 cold damage ตอบ" },
      { id:"hex", name:"Hex", icon:"🎯", school:"Enchantment", range:"90ft", desc:"สาปศัตรู เพิ่ม 1d6 necrotic ต่อ hit", detail:"concentration 1 ชั่วโมง — เพิ่ม 1d6 necrotic ทุกครั้งที่ hit — spell หลักของ Warlock" },
      { id:"hellishrebuke", name:"Hellish Rebuke", icon:"🔥", school:"Evocation", range:"60ft", desc:"Reaction! ตอบโต้ด้วยไฟนรก", detail:"Reaction ตอนโดนโจมตี — 2d10 fire damage — DEX save ครึ่ง" },
      { id:"witchbolt", name:"Witch Bolt", icon:"⚡", school:"Evocation", range:"30ft", desc:"สายฟ้าต่อเนื่องทุกรอบ", detail:"Hit แล้วติดกัน — bonus action ทำ 1d12 lightning อีกครั้งต่อรอบ" },
    ],
  },
  bard: {
    cantrips: [
      { id:"viciousmockery", name:"Vicious Mockery", icon:"😂", school:"Enchantment", range:"60ft", desc:"ด่าศัตรู เสีย disadvantage attack", detail:"WIS save — 1d4 psychic + disadvantage บน attack roll รอบถัดไป" },
      { id:"minorillusion_b", name:"Minor Illusion", icon:"🎭", school:"Illusion", range:"30ft", desc:"สร้างภาพหรือเสียงลวงตา", detail:"สร้าง illusion เสียงหรือภาพ 5 ฟุต" },
      { id:"prestidigitation_b", name:"Prestidigitation", icon:"✨", school:"Transmutation", range:"10ft", desc:"เวทย์ลูกเล่นเบาๆ หลากหลาย", detail:"ทำกลไฟ ทำความสะอาด สร้างเสียง กลิ่น รส" },
      { id:"thunderclap", name:"Thunderclap", icon:"⚡", school:"Evocation", range:"5ft", desc:"เสียงฟ้าผ่า AoE รอบตัว", detail:"CON save — สิ่งมีชีวิตในรัศมี 5 ฟุต ทำ 1d6 thunder damage" },
    ],
    level1: [
      { id:"curewounds_b", name:"Cure Wounds", icon:"💚", school:"Evocation", range:"Touch", desc:"รักษา HP ด้วยการสัมผัส", detail:"รักษา 1d8+CHA modifier HP" },
      { id:"healingword_b", name:"Healing Word", icon:"🎵", school:"Evocation", range:"60ft", desc:"รักษา HP ระยะไกล bonus action", detail:"Bonus action รักษา 1d4+CHA HP ระยะ 60 ฟุต" },
      { id:"tashashl", name:"Tasha's Hideous Laughter", icon:"🤣", school:"Enchantment", range:"30ft", desc:"บังคับศัตรูหัวเราะล้มลง prone", detail:"WIS save — ล้มหัวเราะ prone + incapacitated — concentration 1 นาที" },
      { id:"dissonantwhispers", name:"Dissonant Whispers", icon:"👂", school:"Enchantment", range:"60ft", desc:"กระซิบลับ บังคับวิ่งหนี OA", detail:"WIS save — 3d6 psychic + ต้องใช้ reaction วิ่งหนีไกลสุด" },
      { id:"sleep_b", name:"Sleep", icon:"💤", school:"Enchantment", range:"90ft", desc:"ทำให้กลุ่มศัตรูหลับ", detail:"ทอย 5d8 เปรียบกับ HP ศัตรู — HP น้อยสุดหลับก่อน" },
    ],
  },
  paladin: {
    cantrips: [],
    level1: [
      { id:"bless_p", name:"Bless", icon:"✨", school:"Enchantment", range:"30ft", desc:"+1d4 attack และ save ให้ 3 คน", detail:"3 สิ่งมีชีวิตได้ +1d4 บน attack roll และ saving throw — concentration 1 นาที" },
      { id:"command_p", name:"Command", icon:"📢", school:"Enchantment", range:"60ft", desc:"สั่ง 1 คำ บังคับศัตรู 1 รอบ", detail:"WIS save — สั่ง Flee, Grovel, Halt, Drop, Approach" },
      { id:"shieldoffaith_p", name:"Shield of Faith", icon:"🛡️", school:"Abjuration", range:"60ft", desc:"+2 AC ให้ ally ตลอด 10 นาที", detail:"Bonus action — +2 AC ให้ตัวเองหรือ ally — concentration 10 นาที" },
      { id:"wrathful_p", name:"Wrathful Smite", icon:"😡", school:"Evocation", range:"Self", desc:"+1d6 psychic + ทำให้ศัตรูกลัว", detail:"concentration — ตอน hit เพิ่ม 1d6 psychic + WIS save หรือ frightened" },
      { id:"heroism", name:"Heroism", icon:"🦁", school:"Enchantment", range:"Touch", desc:"ป้องกัน frightened + Temp HP ทุกรอบ", detail:"concentration 1 นาที — ป้องกัน frightened — รับ CHA temp HP ต้นรอบ" },
    ],
  },
  ranger: {
    cantrips: [],
    level1: [
      { id:"huntersmark", name:"Hunter's Mark", icon:"🎯", school:"Divination", range:"90ft", desc:"มาร์คเป้า เพิ่ม 1d6 ทุก hit", detail:"Bonus action — เพิ่ม 1d6 damage ทุก hit — spell หลักของ Ranger" },
      { id:"fogcloud", name:"Fog Cloud", icon:"🌫️", school:"Conjuration", range:"120ft", desc:"หมอกบังทัศนวิสัย 1 ชั่วโมง", detail:"Sphere 20 ฟุต heavily obscured — concentration 1 ชั่วโมง" },
      { id:"goodberry", name:"Goodberry", icon:"🫐", school:"Transmutation", range:"Touch", desc:"10 ลูกผลไม้ รักษา 1 HP / ลูก", detail:"สร้าง 10 berries — แต่ละลูกกิน รักษา 1 HP และหายหิว" },
      { id:"ensnaring_strike", name:"Ensnaring Strike", icon:"🕸️", school:"Conjuration", range:"Self", desc:"ตี แล้วรัดศัตรูด้วยเถาวัลย์", detail:"Bonus action — ตอน hit เถาวัลย์รัดศัตรู STR save หรือ restrained" },
    ],
  },
  sorcerer: {
    cantrips: [
      { id:"firebolt_s", name:"Fire Bolt", icon:"🔥", school:"Evocation", range:"120ft", desc:"ยิงลูกไฟ 1d10 fire damage", detail:"Ranged spell attack ระยะ 120 ฟุต ทำ 1d10 fire damage" },
      { id:"rayoffrost_s", name:"Ray of Frost", icon:"❄️", school:"Evocation", range:"60ft", desc:"น้ำแข็ง ชะลอศัตรู 10 ฟุต", detail:"1d8 cold damage — ลดความเร็วศัตรู 10 ฟุต" },
      { id:"shockinggrasp_s", name:"Shocking Grasp", icon:"⚡", school:"Evocation", range:"Touch", desc:"ไฟฟ้าสัมผัส ป้องกัน reaction", detail:"1d8 lightning สัมผัส — ป้องกัน reaction ศัตรู" },
      { id:"minorillusion_s", name:"Minor Illusion", icon:"🎭", school:"Illusion", range:"30ft", desc:"สร้างภาพหรือเสียงลวงตา", detail:"สร้าง illusion เสียงหรือภาพ 5 ฟุต" },
      { id:"prestidigitation_s", name:"Prestidigitation", icon:"✨", school:"Transmutation", range:"10ft", desc:"เวทย์ลูกเล่นอเนกประสงค์", detail:"ทำกลไฟ ทำความสะอาด สร้างเสียง กลิ่น รส" },
    ],
    level1: [
      { id:"magicmissile_s", name:"Magic Missile", icon:"🎯", school:"Evocation", range:"120ft", desc:"3 ลูกดาว ไม่พลาด force damage", detail:"3 ลูก แต่ละทำ 1d4+1 force — ไม่ต้องทอย attack" },
      { id:"burninghands_s", name:"Burning Hands", icon:"🔥", school:"Evocation", range:"15ft cone", desc:"พ่นไฟ cone AoE 3d6 fire", detail:"DEX save — 3d6 fire damage — Quicken Spell ยิง 2 ครั้งต่อรอบ" },
      { id:"sleep_s", name:"Sleep", icon:"💤", school:"Enchantment", range:"90ft", desc:"ทำให้กลุ่มศัตรูหลับ", detail:"ทอย 5d8 เปรียบกับ HP ศัตรู — HP น้อยสุดหลับก่อน" },
      { id:"shield_s", name:"Shield", icon:"🛡️", school:"Abjuration", range:"Self", desc:"Reaction +5 AC จนถึงเทิร์นถัดไป", detail:"Reaction — +5 AC ป้องกัน Magic Missile ด้วย" },
      { id:"chromatic_orb", name:"Chromatic Orb", icon:"🌈", school:"Evocation", range:"90ft", desc:"เลือก element ทำ 3d8 damage", detail:"เลือก acid, cold, fire, lightning, poison, thunder — 3d8 damage" },
    ],
  },
};

const GAME_SKILL_DESCS = {
  "Acrobatics":       "ทรงตัว ไต่ กระโดด ใช้ DEX",
  "Animal Handling":  "สื่อสารและควบคุมสัตว์ ใช้ WIS",
  "Arcana":           "ความรู้เรื่องเวทย์มนตร์ ใช้ INT",
  "Athletics":        "ปีนป่าย ว่ายน้ำ กระโดด ใช้ STR",
  "Deception":        "โกหก หลอกลวง ปลอมตัว ใช้ CHA",
  "History":          "ความรู้ประวัติศาสตร์ ใช้ INT",
  "Insight":          "อ่านใจคน จับโกหก ใช้ WIS",
  "Intimidation":     "ข่มขู่ คุกคาม ใช้ CHA",
  "Investigation":    "ค้นหาเบาะแส วิเคราะห์ ใช้ INT",
  "Medicine":         "รักษาบาดแผล วินิจฉัยโรค ใช้ WIS",
  "Nature":           "ความรู้สัตว์ พืช ภูมิประเทศ ใช้ INT",
  "Perception":       "ตรวจจับสิ่งแวดล้อม ฟัง มอง ใช้ WIS",
  "Performance":      "ร้องเพลง แสดง เล่นดนตรี ใช้ CHA",
  "Persuasion":       "โน้มน้าว เจรจา ใช้ CHA",
  "Religion":         "ความรู้เทพเจ้าและพิธีกรรม ใช้ INT",
  "Sleight of Hand":  "ล้วงกระเป๋า ซ่อนของ ใช้ DEX",
  "Stealth":          "แอบซ่อน เคลื่อนที่เงียบ ใช้ DEX",
  "Survival":         "ล่าสัตว์ นำทาง ตั้งแคมป์ ใช้ WIS",
};

const GAME_BACKGROUNDS = [
  { id:"acolyte", name:"Acolyte", icon:"⛪", desc:"เคยรับใช้วัดหรือเทพเจ้า", skills:["Insight","Religion"], feature:"Shelter of the Faithful", featureDesc:"วัดของเทพที่คุณนับถือให้ที่พักฟรีและรักษาได้" },
  { id:"soldier", name:"Soldier", icon:"🪖", desc:"อดีตทหารผ่านศึก", skills:["Athletics","Intimidation"], feature:"Military Rank", featureDesc:"ทหารในพื้นที่รู้จัก rank คุณ" },
  { id:"criminal", name:"Criminal", icon:"🔓", desc:"มีอดีตอันมืดหม่น", skills:["Deception","Stealth"], feature:"Criminal Contact", featureDesc:"มี contact ใต้ดิน ติดต่อข้อมูลมืดได้ทุกที่" },
  { id:"noble", name:"Noble", icon:"👑", desc:"ลูกหลานตระกูลสูงศักดิ์", skills:["History","Persuasion"], feature:"Position of Privilege", featureDesc:"คนชั้นสูงมักต้อนรับ เข้าถึงพื้นที่ restricted ได้" },
  { id:"sage", name:"Sage", icon:"📚", desc:"นักวิชาการผู้แสวงหาความรู้", skills:["Arcana","History"], feature:"Researcher", featureDesc:"รู้ว่าจะหาข้อมูลที่ไหน ถ้าไม่รู้เองก็รู้ว่าถามใคร" },
  { id:"outlander", name:"Outlander", icon:"🏔️", desc:"ใช้ชีวิตในป่าและธรรมชาติ", skills:["Athletics","Survival"], feature:"Wanderer", featureDesc:"จำแผนที่ได้แม่นยำ หาอาหารและน้ำในป่าสำหรับ 6 คน" },
  { id:"folk_hero", name:"Folk Hero", icon:"🌾", desc:"วีรบุรุษจากชนบท ชาวบ้านรู้จัก", skills:["Animal Handling","Survival"], feature:"Rustic Hospitality", featureDesc:"ชาวบ้านทั่วไปให้ที่พักอาหารและซ่อนตัวจากศัตรู" },
  { id:"charlatan", name:"Charlatan", icon:"🎪", desc:"นักต้มตุ๋น ปลอมตัวเก่ง", skills:["Deception","Sleight of Hand"], feature:"False Identity", featureDesc:"มีตัวตนปลอมสำรองพร้อมเอกสารที่ดูน่าเชื่อถือ" },
  { id:"entertainer", name:"Entertainer", icon:"🎭", desc:"นักแสดงผู้สร้างความบันเทิง", skills:["Acrobatics","Performance"], feature:"By Popular Demand", featureDesc:"แสดงในสถานที่บันเทิง ได้ที่พักและอาหารฟรี" },
  { id:"hermit", name:"Hermit", icon:"🧘", desc:"ฤๅษีผู้ค้นพบความลับ", skills:["Medicine","Religion"], feature:"Discovery", featureDesc:"ค้นพบความลับยิ่งใหญ่ขณะโดดเดี่ยว — DM กำหนด" },
];

// Helper: get class data by name (for character-sheet.html compatibility)
function getClassData(className) {
  if (!className) return null;
  const id = className.toLowerCase().replace(/\s+/g,'-').replace(/'/g,'');
  return GAME_CLASSES.find(c => c.id === id || c.name.toLowerCase() === className.toLowerCase()) || null;
}

// Helper: get race data by name
function getRaceData(raceName) {
  if (!raceName) return null;
  return GAME_RACES.find(r => r.name.toLowerCase() === raceName.toLowerCase()) || null;
}

// Helper: get spell suggestions for a class
function getSpellSuggestions(className) {
  if (!className) return null;
  const id = className.toLowerCase().replace(/\s+/g,'-');
  return GAME_SPELL_DATA[id] || null;
}
