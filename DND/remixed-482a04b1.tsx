import { useState } from "react";

const RACES = [
  { id: "human", name: "Human", icon: "👤", desc: "หลากหลาย ปรับตัวเก่ง", bonuses: { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 }, traits: ["Extra Language", "+1 ทุก Ability Score"] },
  { id: "elf", name: "Elf", icon: "🧝", desc: "ว่องไว มีเสน่ห์ มีอายุยืน", bonuses: { dex: 2 }, traits: ["Darkvision 60ft", "Fey Ancestry", "Trance", "+2 DEX"] },
  { id: "dwarf", name: "Dwarf", icon: "⛏️", desc: "แข็งแกร่ง อึด ทนทาน", bonuses: { con: 2 }, traits: ["Darkvision 60ft", "Dwarven Resilience", "Stonecunning", "+2 CON"] },
  { id: "halfling", name: "Halfling", icon: "🍀", desc: "โชคดี กล้าหาญ ขี้เล่น", bonuses: { dex: 2 }, traits: ["Lucky", "Brave", "Nimble", "+2 DEX"] },
  { id: "gnome", name: "Gnome", icon: "🔬", desc: "ฉลาด มีไหวพริบ สนุกสนาน", bonuses: { int: 2 }, traits: ["Darkvision 60ft", "Gnome Cunning", "+2 INT"] },
  { id: "tiefling", name: "Tiefling", icon: "😈", desc: "ลูกหลานซาตาน มีพลังมืด", bonuses: { int: 1, cha: 2 }, traits: ["Darkvision 60ft", "Hellish Resistance", "Infernal Legacy", "+1 INT +2 CHA"] },
  { id: "dragonborn", name: "Dragonborn", icon: "🐉", desc: "ลูกหลานมังกร มีพลังลมหายใจ", bonuses: { str: 2, cha: 1 }, traits: ["Draconic Ancestry", "Breath Weapon", "Damage Resistance", "+2 STR +1 CHA"] },
  { id: "half-elf", name: "Half-Elf", icon: "🌗", desc: "ลูกครึ่งเอลฟ์ มีเสน่ห์สูง", bonuses: { cha: 2 }, traits: ["Darkvision 60ft", "Fey Ancestry", "Skill Versatility", "+2 CHA +1×2"] },
  { id: "half-orc", name: "Half-Orc", icon: "💪", desc: "ลูกครึ่งออร์ค แข็งแกร่งดุดัน", bonuses: { str: 2, con: 1 }, traits: ["Darkvision 60ft", "Relentless Endurance", "Savage Attacks", "+2 STR +1 CON"] },
  { id: "aasimar", name: "Aasimar", icon: "😇", desc: "ลูกหลานเทพ แสงสวรรค์อยู่ในตัว", bonuses: { wis: 1, cha: 2 }, traits: ["Darkvision 60ft", "Celestial Resistance", "Healing Hands", "+1 WIS +2 CHA"] },
  { id: "tabaxi", name: "Tabaxi", icon: "🐱", desc: "มนุษย์แมวผู้อยากรู้อยากเห็น", bonuses: { dex: 2, cha: 1 }, traits: ["Darkvision 60ft", "Feline Agility", "Cat's Claws", "+2 DEX +1 CHA"] },
  { id: "warforged", name: "Warforged", icon: "🤖", desc: "หุ่นยนต์สงครามผู้มีจิตวิญญาณ", bonuses: { con: 2, str: 1 }, traits: ["Constructed Resilience", "Integrated Protection", "Sentry's Rest", "+2 CON +1 STR"] },
];

const CLASSES = [
  { id: "fighter", name: "Fighter", icon: "⚔️", role: "Martial", hitDie: "d10", desc: "นักรบผู้เชี่ยวชาญทุกอาวุธ", primary: ["STR","DEX"], saves: ["STR","CON"], skills: ["Acrobatics","Animal Handling","Athletics","History","Insight","Intimidation","Perception","Survival"], spellcaster: false, statTip: { priority: ["STR หรือ DEX","CON"], standard: { str:15,dex:13,con:14,int:8,wis:12,cha:10 }, note:"เน้น STR สำหรับ melee หรือ DEX สำหรับ archer/finesse — CON สูงเพื่อ HP เยอะ — Second Wind ฟื้นเลือดได้เองทุก Short Rest" } },
  { id: "wizard", name: "Wizard", icon: "🧙", role: "Arcane Caster", hitDie: "d6", desc: "จอมเวทย์ผู้เชี่ยวชาญคาถาลึกลับ", primary: ["INT"], saves: ["INT","WIS"], skills: ["Arcana","History","Insight","Investigation","Medicine","Religion"], spellcaster: true, statTip: { priority: ["INT","CON","DEX"], standard: { str:8,dex:14,con:14,int:15,wis:12,cha:10 }, note:"INT คือทุกอย่างของ Wizard — Spell DC, Attack Bonus, Arcane Recovery — CON ช่วย Concentration spell ไม่หลุด" } },
  { id: "rogue", name: "Rogue", icon: "🗡️", role: "Skill Expert", hitDie: "d8", desc: "โจรผู้เชี่ยวชาญการลอบโจมตี", primary: ["DEX"], saves: ["DEX","INT"], skills: ["Acrobatics","Athletics","Deception","Insight","Intimidation","Investigation","Perception","Performance","Persuasion","Sleight of Hand","Stealth"], spellcaster: false, statTip: { priority: ["DEX","CON","INT"], standard: { str:8,dex:15,con:14,int:13,wis:12,cha:10 }, note:"DEX ใช้ทั้ง attack, damage, AC และ Stealth — Sneak Attack เพิ่ม 1d6 ต่อ 2 level — Expertise สองทักษะ" } },
  { id: "cleric", name: "Cleric", icon: "✨", role: "Divine Caster", hitDie: "d8", desc: "นักบวชผู้รับพลังจากเทพเจ้า", primary: ["WIS"], saves: ["WIS","CHA"], skills: ["History","Insight","Medicine","Persuasion","Religion"], spellcaster: true, statTip: { priority: ["WIS","CON","STR"], standard: { str:14,dex:8,con:14,int:10,wis:15,cha:12 }, note:"WIS คือแหล่งพลังของ Cleric — Channel Divinity ใช้ได้ทุก Short Rest — สามารถเป็นได้ทั้ง healer และ damage dealer" } },
  { id: "ranger", name: "Ranger", icon: "🏹", role: "Martial + Caster", hitDie: "d10", desc: "นักล่าผู้เชี่ยวชาญป่าและธรรมชาติ", primary: ["DEX","WIS"], saves: ["STR","DEX"], skills: ["Animal Handling","Athletics","Insight","Investigation","Nature","Perception","Stealth","Survival"], spellcaster: true, statTip: { priority: ["DEX","WIS","CON"], standard: { str:8,dex:15,con:14,int:10,wis:13,cha:12 }, note:"DEX สำหรับยิงธนูและ AC — WIS ส่งผลต่อ spell DC — Favored Enemy และ Natural Explorer ให้ bonus ในป่า" } },
  { id: "paladin", name: "Paladin", icon: "🛡️", role: "Martial + Divine", hitDie: "d10", desc: "อัศวินศักดิ์สิทธิ์ผู้สาบานต่อเทพ", primary: ["STR","CHA"], saves: ["WIS","CHA"], skills: ["Athletics","Insight","Intimidation","Medicine","Persuasion","Religion"], spellcaster: true, statTip: { priority: ["STR","CHA","CON"], standard: { str:15,dex:8,con:14,int:10,wis:12,cha:13 }, note:"STR สำหรับต่อสู้ — CHA เพิ่มพลัง Aura of Protection (สำคัญมาก!) — Divine Smite ใช้ slot เพิ่ม 2d8 radiant ต่อ hit" } },
  { id: "barbarian", name: "Barbarian", icon: "🪓", role: "Martial", hitDie: "d12", desc: "นักรบป่าเถื่อนผู้มี Rage", primary: ["STR"], saves: ["STR","CON"], skills: ["Animal Handling","Athletics","Intimidation","Nature","Perception","Survival"], spellcaster: false, statTip: { priority: ["STR","CON","DEX"], standard: { str:15,dex:13,con:14,int:8,wis:12,cha:10 }, note:"STR และ CON สูงสุด — ระหว่าง Rage ใช้ CON แทน AC (Unarmored Defense) — Rage ให้ resistance ต่อ physical damage" } },
  { id: "bard", name: "Bard", icon: "🎶", role: "Support + Caster", hitDie: "d8", desc: "นักดนตรีผู้มีพลังเวทย์แห่งดนตรี", primary: ["CHA"], saves: ["DEX","CHA"], skills: ["Acrobatics","Animal Handling","Arcana","Athletics","Deception","History","Insight","Intimidation","Investigation","Medicine","Nature","Perception","Performance","Persuasion","Religion","Sleight of Hand","Stealth","Survival"], spellcaster: true, statTip: { priority: ["CHA","DEX","CON"], standard: { str:8,dex:14,con:14,int:10,wis:12,cha:15 }, note:"CHA คือทุกอย่าง — Bardic Inspiration ให้ 1d6 ให้ ally ทุก Short Rest — Jack of All Trades เพิ่มครึ่ง proficiency ทุกทักษะ" } },
  { id: "druid", name: "Druid", icon: "🌿", role: "Divine Caster", hitDie: "d8", desc: "นักธรรมชาติผู้แปลงร่างได้", primary: ["WIS"], saves: ["INT","WIS"], skills: ["Arcana","Animal Handling","Insight","Medicine","Nature","Perception","Religion","Survival"], spellcaster: true, statTip: { priority: ["WIS","CON","DEX"], standard: { str:8,dex:14,con:14,int:10,wis:15,cha:12 }, note:"WIS สูงสุด — Wild Shape แปลงร่างเป็นสัตว์ใช้ค่า STR/DEX/CON ของสัตว์แทน — ไม่สวมเกราะโลหะได้" } },
  { id: "warlock", name: "Warlock", icon: "🌑", role: "Arcane Caster", hitDie: "d8", desc: "ผู้ทำสัญญากับสิ่งมืด", primary: ["CHA"], saves: ["WIS","CHA"], skills: ["Arcana","Deception","History","Intimidation","Investigation","Nature","Religion"], spellcaster: true, statTip: { priority: ["CHA","CON","DEX"], standard: { str:8,dex:14,con:13,int:10,wis:12,cha:15 }, note:"CHA ส่งผลต่อทุก spell — slot น้อยแต่คืนทุก Short Rest! — Eldritch Blast + Invocations ทำให้แข็งแกร่งมาก" } },
  { id: "sorcerer", name: "Sorcerer", icon: "💫", role: "Arcane Caster", hitDie: "d6", desc: "จอมเวทย์ผู้มีพลังธาตุในสายเลือด", primary: ["CHA"], saves: ["CON","CHA"], skills: ["Arcana","Deception","Insight","Intimidation","Persuasion","Religion"], spellcaster: true, statTip: { priority: ["CHA","CON","DEX"], standard: { str:8,dex:14,con:14,int:10,wis:12,cha:15 }, note:"CHA คือ Spell DC และ attack — Metamagic ดัดแปลง spell ได้ (Quicken, Twin, Subtle) — Sorcery Points คืนทุก Long Rest" } },
  { id: "monk", name: "Monk", icon: "🥋", role: "Martial", hitDie: "d8", desc: "นักพรตผู้เชี่ยวชาญศิลปะการต่อสู้ด้วยมือเปล่า", primary: ["DEX","WIS"], saves: ["STR","DEX"], skills: ["Acrobatics","Athletics","History","Insight","Religion","Stealth"], spellcaster: false, statTip: { priority: ["DEX","WIS","CON"], standard: { str:8,dex:15,con:14,int:10,wis:13,cha:10 }, note:"DEX สำหรับโจมตีและ AC — WIS เพิ่ม AC (Unarmored Defense = 10+DEX+WIS) — Ki Points ใช้ Flurry of Blows, Patient Defense, Step of the Wind" } },
];

// ─── SPELLS DATABASE ───────────────────────────────────────
const SPELL_DATA = {
  wizard: {
    cantrips: [
      { id: "firebolt", name: "Fire Bolt", icon: "🔥", school: "Evocation", range: "120ft", desc: "ยิงลูกไฟใส่เป้าหมาย", detail: "Ranged spell attack ระยะ 120 ฟุต ทำ 1d10 fire damage — cantrip หลักสำหรับ Wizard ที่ต้องการ damage ระยะไกล" },
      { id: "magehand", name: "Mage Hand", icon: "🖐️", school: "Conjuration", range: "30ft", desc: "เรียกมือผีลอยได้ 1 นาที", detail: "สร้างมือผีในระยะ 30 ฟุต ใช้หยิบของ เปิดประตู กดกลไก หรือเบี่ยงเบนความสนใจ — utility อันดับ 1" },
      { id: "prestidigitation", name: "Prestidigitation", icon: "✨", school: "Transmutation", range: "10ft", desc: "เวทย์ลูกเล่นเบาๆ หลากหลาย", detail: "ทำกลไฟเล็กๆ ทำความสะอาด สร้างเสียง กลิ่น รส หรือสัญลักษณ์ได้ — utility roleplay อเนกประสงค์" },
      { id: "minorillusion", name: "Minor Illusion", icon: "🎭", school: "Illusion", range: "30ft", desc: "สร้างภาพหรือเสียงลวงตา", detail: "สร้าง illusion เสียงหรือภาพนิ่งขนาด 5 ฟุต — ลวงศัตรู สร้างทางออกปลอม หรือใช้ diversion ใน stealth" },
      { id: "shockinggrasp", name: "Shocking Grasp", icon: "⚡", school: "Evocation", range: "Touch", desc: "ไฟฟ้า สัมผัส ป้องกัน reaction", detail: "สัมผัสศัตรู ทำ 1d8 lightning damage — ศัตรูสวมเกราะโลหะโดน advantage — ป้องกัน reaction ไป 1 รอบ ดีสำหรับหนีจากศัตรู" },
      { id: "rayoffrost", name: "Ray of Frost", icon: "❄️", school: "Evocation", range: "60ft", desc: "ยิงลำแสงน้ำแข็ง ชะลอศัตรู", detail: "Ranged spell attack ทำ 1d8 cold damage — ศัตรูที่โดนลดความเร็ว 10 ฟุตจนถึงรอบถัดไป — ดีควบคุมการเคลื่อนที่" },
      { id: "poisonspray", name: "Poison Spray", icon: "☠️", school: "Conjuration", range: "10ft", desc: "พ่นพิษ damage สูงสุดใน cantrip", detail: "พ่นพิษระยะ 10 ฟุต ศัตรูต้อง CON save — ถ้าล้มเหลว 1d12 poison damage — damage สูงที่สุดในบรรดา cantrip แต่ระยะสั้น" },
      { id: "chill_touch", name: "Chill Touch", icon: "💀", school: "Necromancy", range: "120ft", desc: "มือผีป้องกันการฟื้น HP", detail: "Ranged spell attack ทำ 1d8 necrotic — ศัตรูที่โดนป้องกันไม่ให้ฟื้น HP จากใด ๆ ได้ 1 รอบ — ดีมากกับ undead" },
    ],
    level1: [
      { id: "magicmissile", name: "Magic Missile", icon: "🎯", school: "Evocation", range: "120ft", desc: "3 ลูกดาวแม่นยำ ไม่มีพลาด", detail: "ยิง 3 ลูก แต่ละลูกทำ 1d4+1 force damage — ไม่ต้องทอย attack roll — โดนทุกครั้ง เลือกเป้าได้ ดีกับศัตรู HP ต่ำ" },
      { id: "sleep", name: "Sleep", icon: "💤", school: "Enchantment", range: "90ft", desc: "ทำให้กลุ่มศัตรูหลับ", detail: "ทอย 5d8 แล้วเปรียบกับ HP ของศัตรู — ศัตรู HP น้อยสุดหลับก่อน — ไม่ rounding — ดีมากกับศัตรูกลุ่มเล็ก HP ต่ำ" },
      { id: "burninghands", name: "Burning Hands", icon: "🔥", school: "Evocation", range: "15ft cone", desc: "พ่นไฟเป็นแนวกว้าง", detail: "ไฟ cone 15 ฟุต ทำ 3d6 fire damage — DEX save ได้ครึ่ง — AoE ดีสำหรับศัตรูรวมกลุ่ม เพิ่ม 1d6 ต่อ slot สูงขึ้น" },
      { id: "charmeperson", name: "Charm Person", icon: "💖", school: "Enchantment", range: "30ft", desc: "ทำให้คนมองว่าคุณเป็นมิตร", detail: "เป้า WIS save — ถ้าล้มเหลว มองคุณเป็น friendly acquaintance 1 ชั่วโมง — ใช้ใน roleplay และเจรจา สุดยอด" },
      { id: "detectmagic", name: "Detect Magic", icon: "🔮", school: "Divination", range: "Self", desc: "รับรู้เวทย์รอบข้าง ritual ได้", detail: "ระยะ 30 ฟุต รับรู้ตำแหน่ง magic ทั้งหมด — ritual cast ได้ (ไม่ใช้ slot) — ใช้สำรวจ dungeon, item, และ traps" },
      { id: "shield", name: "Shield", icon: "🛡️", school: "Abjuration", range: "Self", desc: "Reaction +5 AC จนถึงเทิร์นถัดไป", detail: "Reaction ตอนโดน attack — +5 AC ป้องกันการโจมตีนั้น — ป้องกัน Magic Missile ด้วย — spell ที่ดีที่สุดสำหรับ Wizard เอาตัวรอด" },
      { id: "thunderwave", name: "Thunderwave", icon: "💥", school: "Evocation", range: "15ft cube", desc: "คลื่นระเบิดผลักศัตรูออก", detail: "15 ฟุต cube รอบตัว ทำ 2d8 thunder damage + ผลักออก 10 ฟุต — CON save ครึ่ง — ดีตอนศัตรูโอบล้อม หรือผลักออกจากหน้าผา" },
      { id: "identify", name: "Identify", icon: "🔍", school: "Divination", range: "Touch", desc: "ระบุ property ของ magic item", detail: "รู้คุณสมบัติ spell และ magic item ทั้งหมด — ritual cast ได้ — จำเป็นมากสำหรับ loot ที่ยังไม่รู้จัก" },
      { id: "mage_armor", name: "Mage Armor", icon: "🧥", school: "Abjuration", range: "Touch", desc: "AC 13+DEX นาน 8 ชั่วโมง", detail: "ให้ AC = 13+DEX modifier นาน 8 ชั่วโมง — ต้องไม่ใส่เกราะ — จำเป็นมากสำหรับ Wizard ที่ AC ต่ำมาก" },
      { id: "find_familiar", name: "Find Familiar", icon: "🦉", school: "Conjuration", range: "10ft", desc: "เรียกสัตว์ดูแลและส่งสายตา", detail: "ritual — เรียก familiar (owl, cat, toad...) — ส่งสายตาผ่าน familiar ได้ — ช่วย Help action ให้ ally ได้ advantage — utility ยอดเยี่ยม" },
    ],
  },
  cleric: {
    cantrips: [
      { id: "sacredflame", name: "Sacred Flame", icon: "🕯️", school: "Evocation", range: "60ft", desc: "เปลวเพลิงศักดิ์สิทธิ์จากฟ้า", detail: "DEX save — ถ้าล้มเหลว 1d8 radiant damage — ไม่รับประโยชน์จาก cover — ดีกับศัตรูที่ DEX ต่ำหรืออยู่หลังกำแพง" },
      { id: "guidance", name: "Guidance", icon: "🌟", school: "Divination", range: "Touch", desc: "เพิ่ม 1d4 ให้ ability check", detail: "concentration 1 นาที เพิ่ม 1d4 ให้ ability check ได้ครั้งนึง — utility สุดยอดนอก combat ใช้กับ ally ก่อนทำ check" },
      { id: "light", name: "Light", icon: "💡", school: "Evocation", range: "Touch", desc: "วัตถุส่องแสง 20 ฟุต 1 ชั่วโมง", detail: "วัตถุส่องแสงรัศมี 20 ฟุต นาน 1 ชั่วโมง — ใช้เดิน dungeon ในความมืด — ศัตรูถือวัตถุนั้นต้อง DEX save" },
      { id: "thaumaturgy", name: "Thaumaturgy", icon: "🔊", school: "Transmutation", range: "30ft", desc: "แสดงปาฏิหาริย์เล็กน้อย", detail: "เสียงดังขึ้น 3 เท่า เปลี่ยนสีตา ทำให้ประตูสั่น สร้างเสียงฟ้าร้อง — ดี roleplay โดยเฉพาะตอน intimidate" },
      { id: "resistance", name: "Resistance", icon: "🛡️", school: "Abjuration", range: "Touch", desc: "เพิ่ม 1d4 ให้ saving throw", detail: "concentration 1 นาที เพิ่ม 1d4 ให้ saving throw ได้ครั้งนึง — ดีป้องกัน spell ของศัตรู ใช้ตอน party กำลังจะทำ save" },
      { id: "spareothedying", name: "Spare the Dying", icon: "💚", school: "Necromancy", range: "Touch", desc: "ทำให้ ally ที่กำลังจะตายเสถียร", detail: "สัมผัส creature ที่ HP 0 — stable ทันที — ไม่ต้องทอย death save อีกต่อไป — ช่วยชีวิตในยามฉุกเฉิน" },
      { id: "toll_the_dead", name: "Toll the Dead", icon: "🔔", school: "Necromancy", range: "60ft", desc: "ระฆังมรณะ — damage สูงถ้าบาดเจ็บ", detail: "WIS save — 1d8 necrotic ถ้าเป้าเต็ม HP — เพิ่มเป็น 1d12 ถ้าเป้า HP ไม่เต็ม — damage cantrip สูงสุดของ Cleric" },
    ],
    level1: [
      { id: "curewounds", name: "Cure Wounds", icon: "💚", school: "Evocation", range: "Touch", desc: "รักษา HP ด้วยการสัมผัส", detail: "รักษา 1d8+WIS modifier HP — ต้องสัมผัส — เพิ่ม 1d8 ต่อ slot สูงขึ้น — spell หลักสำหรับ heal ใน combat" },
      { id: "healingword", name: "Healing Word", icon: "🎵", school: "Evocation", range: "60ft", desc: "รักษา HP ระยะไกล bonus action!", detail: "Bonus action! รักษา 1d4+WIS HP ระยะ 60 ฟุต — ยืดหยุ่นกว่า Cure Wounds มาก เพราะไม่ต้องเดินไปหา — ดีที่สุดในเกม" },
      { id: "bless", name: "Bless", icon: "✨", school: "Enchantment", range: "30ft", desc: "+1d4 attack และ save ให้ 3 คน", detail: "3 สิ่งมีชีวิต ได้ +1d4 บน attack roll และ saving throw — concentration 1 นาที — buff ที่ดีที่สุดใน level 1" },
      { id: "shieldoffaith", name: "Shield of Faith", icon: "🛡️", school: "Abjuration", range: "60ft", desc: "+2 AC ให้ ally ตลอด 10 นาที", detail: "bonus action — +2 AC นาน 10 นาที concentration — ดีปกป้อง tank หรือตัวเองตอนอยู่แนวหน้า" },
      { id: "command", name: "Command", icon: "📢", school: "Enchantment", range: "60ft", desc: "สั่ง 1 คำ บังคับศัตรู 1 รอบ", detail: "WIS save — สั่ง Flee (วิ่งหนี), Grovel (หมอบกราบ), Halt (หยุด), Drop (ทิ้งอาวุธ), Approach (เดินเข้ามา) — ทำให้เสียรอบ" },
      { id: "inflictwounds", name: "Inflict Wounds", icon: "💀", school: "Necromancy", range: "Touch", desc: "สัมผัสทำ 3d10 necrotic", detail: "Melee spell attack สัมผัสศัตรู ทำ 3d10 necrotic damage — damage สูงที่สุดใน level 1 แต่ต้องเข้าใกล้" },
      { id: "guiding_bolt", name: "Guiding Bolt", icon: "☀️", school: "Evocation", range: "120ft", desc: "ยิงแสงเทพ ทำให้ ally ได้ adv", detail: "Ranged spell attack 4d6 radiant — เป้าหมายถัดไปที่โจมตีเขาได้ advantage — เพิ่ม 1d6 ต่อ slot — damage + utility ยอดเยี่ยม" },
      { id: "sanctuary", name: "Sanctuary", icon: "🕊️", school: "Abjuration", range: "30ft", desc: "ป้องกันไม่ให้ใครโจมตี ally", detail: "bonus action — ศัตรูที่จะโจมตี ally ต้อง WIS save ก่อน — ถ้าล้มเหลวต้องเปลี่ยนเป้า — ดีปกป้อง healer หรือ ally HP ต่ำ" },
    ],
  },
  druid: {
    cantrips: [
      { id: "druidcraft", name: "Druidcraft", icon: "🌸", school: "Transmutation", range: "30ft", desc: "ปาฏิหาริย์ธรรมชาติเล็กๆ", detail: "ทำนายอากาศ ทำให้ดอกไม้บาน จุดเทียน ดับเพลิง สร้างกลิ่น — utility roleplay ในธรรมชาติ" },
      { id: "shillelagh", name: "Shillelagh", icon: "🪵", school: "Transmutation", range: "Self", desc: "ไม้กระบองเวทย์ใช้ WIS โจมตี", detail: "Bonus action — ไม้ใช้ WIS แทน STR สำหรับ attack และ damage 1d8+WIS — ดีมากสำหรับ melee Druid ที่ WIS สูง" },
      { id: "thornwhip", name: "Thorn Whip", icon: "🌿", school: "Transmutation", range: "30ft", desc: "แส้หนามดึงศัตรูเข้า 10 ฟุต", detail: "Melee spell attack — 1d6 piercing — ดึงศัตรูเข้าหา 10 ฟุต — ดีดึงศัตรูออกจาก cover หรือเข้าหา melee fighter" },
      { id: "guidance_d", name: "Guidance", icon: "🌟", school: "Divination", range: "Touch", desc: "เพิ่ม 1d4 ให้ ability check", detail: "concentration 1 นาที เพิ่ม 1d4 ให้ ability check ได้ครั้งนึง — utility สุดยอดนอก combat" },
      { id: "produce_flame", name: "Produce Flame", icon: "🔥", school: "Conjuration", range: "30ft", desc: "เปลวไฟส่องแสงหรือขว้างได้", detail: "ถือเปลวไฟ 10 นาที ส่องแสง 10 ฟุต หรือขว้างเป็น ranged spell attack ทำ 1d8 fire damage" },
      { id: "poison_spray_d", name: "Poison Spray", icon: "☠️", school: "Conjuration", range: "10ft", desc: "พ่นพิษ damage สูงสุดใน cantrip", detail: "CON save — 1d12 poison damage ถ้าล้มเหลว — damage สูงที่สุดใน cantrip แต่ระยะแค่ 10 ฟุต" },
    ],
    level1: [
      { id: "entangle", name: "Entangle", icon: "🌱", school: "Conjuration", range: "90ft", desc: "เถาวัลย์รัดศัตรูในพื้นที่", detail: "พื้นที่ 20 ฟุต เต็มไปด้วยเถาวัลย์ — STR save หรือ restrained — concentration 1 นาที — control สุดยอดของ Druid" },
      { id: "faefire", name: "Faerie Fire", icon: "🧚", school: "Evocation", range: "60ft", desc: "เรืองแสง ทำให้โดน advantage", detail: "DEX save — ถ้าล้มเหลว เรืองแสง ไม่สามารถ invisible ได้ — attack โดน advantage ทุกคน — ดีมากใน party" },
      { id: "healingword_d", name: "Healing Word", icon: "🎵", school: "Evocation", range: "60ft", desc: "รักษา HP ระยะไกล bonus action", detail: "Bonus action รักษา 1d4+WIS HP ระยะ 60 ฟุต — ยืดหยุ่นสูง ใช้ตอน ally ล้มลงหรือ HP ต่ำ" },
      { id: "thunderwave_d", name: "Thunderwave", icon: "💥", school: "Evocation", range: "15ft cube", desc: "ระเบิดผลักศัตรูออก", detail: "cube 15 ฟุต รอบตัว — 2d8 thunder damage + ผลัก 10 ฟุต — CON save ครึ่ง — ดีตอนถูกล้อมหรือ Wild Shape" },
      { id: "animal_friendship", name: "Animal Friendship", icon: "🐾", school: "Enchantment", range: "30ft", desc: "ทำให้สัตว์มองคุณเป็นมิตร", detail: "WIS save — สัตว์ไม่โจมตีคุณ 24 ชั่วโมง — ใช้กับสัตว์ INT ≤3 เท่านั้น — ดีใน wilderness" },
      { id: "speak_with_animals", name: "Speak with Animals", icon: "🐺", school: "Divination", range: "Self", desc: "คุยกับสัตว์ได้ 10 นาที ritual", detail: "ritual — คุยกับสัตว์ได้ 10 นาที — ถามเรื่อง location, enemies หรือขอความช่วยเหลือ — ดี roleplay และ scouting" },
      { id: "cure_wounds_d", name: "Cure Wounds", icon: "💚", school: "Evocation", range: "Touch", desc: "รักษา HP ด้วยการสัมผัส", detail: "รักษา 1d8+WIS HP สัมผัส — เพิ่ม 1d8 ต่อ slot สูงขึ้น" },
    ],
  },
  warlock: {
    cantrips: [
      { id: "eldritch", name: "Eldritch Blast", icon: "🌑", school: "Evocation", range: "120ft", desc: "ยิงลำแสง force — cantrip ดีที่สุด", detail: "Ranged spell attack ทำ 1d10 force damage ระยะ 120 ฟุต — Invocations ปรับแต่งได้ เช่น ผลักออก ดึงเข้า ช้าลง — cantrip อันดับ 1 ของเกม" },
      { id: "minorillusion_w", name: "Minor Illusion", icon: "🎭", school: "Illusion", range: "30ft", desc: "สร้างภาพหรือเสียงลวงตา", detail: "สร้าง illusion เสียงหรือภาพนิ่งขนาด 5 ฟุต — ใช้เบี่ยงเบนความสนใจ สร้างทางออกปลอม หรือ roleplay" },
      { id: "prestidigitation_w", name: "Prestidigitation", icon: "✨", school: "Transmutation", range: "10ft", desc: "เวทย์ลูกเล่นเบาๆ หลากหลาย", detail: "ทำกลไฟ ทำความสะอาด สร้างเสียง กลิ่น รส — roleplay utility สุดยอด" },
      { id: "chill_touch_w", name: "Chill Touch", icon: "💀", school: "Necromancy", range: "120ft", desc: "ป้องกันการฟื้น HP ของเป้าหมาย", detail: "Ranged spell attack 1d8 necrotic — ป้องกันเป้าหมายรับ HP ไม่ได้ 1 รอบ — ดีสำหรับป้องกัน healing potions ศัตรู" },
      { id: "magehand_w", name: "Mage Hand", icon: "🖐️", school: "Conjuration", range: "30ft", desc: "มือผีลอย utility อเนกประสงค์", detail: "มือผีในระยะ 30 ฟุต หยิบของ เปิดประตู กดกลไก — utility ยอดเยี่ยม สำหรับ Warlock ที่มักหลบอยู่ไกล" },
      { id: "true_strike", name: "True Strike", icon: "🎯", school: "Divination", range: "30ft", desc: "Advantage การโจมตีรอบถัดไป", detail: "ใช้ action เพื่อได้ advantage บน attack roll รอบถัดไป — แลกกันได้ดีถ้ามี Eldritch Blast หลายลูก" },
    ],
    level1: [
      { id: "armordagatha", name: "Armor of Agathys", icon: "❄️", school: "Abjuration", range: "Self", desc: "Temp HP + cold damage ตอบโต้", detail: "ได้ 5 temporary HP — ถ้าศัตรูตีโดน ทำ 5 cold damage ตอบ — เพิ่ม slot สูงขึ้น ยิ่งได้มาก — ดีมากสำหรับ melee Warlock" },
      { id: "hex", name: "Hex", icon: "🎯", school: "Enchantment", range: "90ft", desc: "สาปศัตรู เพิ่ม 1d6 necrotic ต่อ hit", detail: "concentration 1 ชั่วโมง — เพิ่ม 1d6 necrotic ทุกครั้งที่ hit — ยัง disadvantage บน ability check เลือกได้ — ดีที่สุดของ Warlock" },
      { id: "hellishrebuke", name: "Hellish Rebuke", icon: "🔥", school: "Evocation", range: "60ft", desc: "Reaction! ตอบโต้ด้วยไฟนรก", detail: "Reaction ตอนโดนโจมตี — 2d10 fire damage — DEX save ครึ่ง — ตอบโต้ศัตรูได้ทันที — เพิ่ม 1d10 ต่อ slot" },
      { id: "witchbolt", name: "Witch Bolt", icon: "⚡", school: "Evocation", range: "30ft", desc: "สายฟ้าต่อเนื่องทุกรอบ", detail: "Hit แล้วติดกัน — bonus action ทำ 1d12 lightning อีกครั้งต่อรอบ — concentration — ดีกับศัตรูตัวเดียว HP สูง" },
      { id: "arms_of_hadar", name: "Arms of Hadar", icon: "🦑", school: "Conjuration", range: "10ft", desc: "หนวดมืด AoE ดูด HP ชั่วคราว", detail: "STR save — 2d6 necrotic และ ไม่สามารถใช้ reaction จนถึงรอบถัดไป — ดี AoE รอบตัวตอนถูกล้อม" },
      { id: "protection_from_evil", name: "Protection from Evil", icon: "✝️", school: "Abjuration", range: "Touch", desc: "ป้องกัน aberrations, fiends ฯลฯ", detail: "concentration 10 นาที — ป้องกัน aberrations, celestials, elementals, fey, fiends, undead โจมตีด้วย advantage ไม่ได้ — ดีใน dungeon" },
    ],
  },
  bard: {
    cantrips: [
      { id: "viciousmockery", name: "Vicious Mockery", icon: "😂", school: "Enchantment", range: "60ft", desc: "ด่าศัตรู เสีย disadvantage attack", detail: "WIS save — 1d4 psychic + disadvantage บน attack roll รอบถัดไป — ไม่เกี่ยวกับภาษา ศัตรูเข้าใจโดยสัญชาตญาณ — cantrip อันดับ 1 ของ Bard" },
      { id: "minorillusion_b", name: "Minor Illusion", icon: "🎭", school: "Illusion", range: "30ft", desc: "สร้างภาพหรือเสียงลวงตา", detail: "สร้าง illusion เสียงหรือภาพ 5 ฟุต — ใช้เบี่ยงเบนความสนใจ diversion ใน stealth หรือ roleplay" },
      { id: "prestidigitation_b", name: "Prestidigitation", icon: "✨", school: "Transmutation", range: "10ft", desc: "เวทย์ลูกเล่นเบาๆ หลากหลาย", detail: "ทำกลไฟ ทำความสะอาด สร้างเสียง กลิ่น รส — roleplay utility สุดยอดสำหรับ Bard นักแสดง" },
      { id: "friends_b", name: "Friends", icon: "😊", school: "Enchantment", range: "Self", desc: "Advantage บน CHA checks ชั่วคราว", detail: "Concentration 1 นาที — advantage บน CHA checks — หมดแล้วอาจโกรธ! ใช้กับ NPC ที่ไม่สำคัญหรือจะไม่เจออีก" },
      { id: "magehand_b", name: "Mage Hand", icon: "🖐️", school: "Conjuration", range: "30ft", desc: "มือผีลอย utility", detail: "มือผีลอยในระยะ 30 ฟุต — utility สำหรับ Bard ที่มักอยู่ห่างจากอันตราย" },
      { id: "thunderclap", name: "Thunderclap", icon: "⚡", school: "Evocation", range: "5ft", desc: "เสียงฟ้าผ่า AoE รอบตัว", detail: "CON save — สิ่งมีชีวิตในรัศมี 5 ฟุต ทำ 1d6 thunder damage — ดังมากจนได้ยินจาก 100 ฟุต — ดีตอนถูกรุม" },
    ],
    level1: [
      { id: "curewounds_b", name: "Cure Wounds", icon: "💚", school: "Evocation", range: "Touch", desc: "รักษา HP ด้วยการสัมผัส", detail: "รักษา 1d8+CHA modifier HP — Bard ใช้ CHA แทน WIS — สัมผัส — spell หลักสำหรับ heal" },
      { id: "healingword_b", name: "Healing Word", icon: "🎵", school: "Evocation", range: "60ft", desc: "รักษา HP ระยะไกล bonus action", detail: "Bonus action รักษา 1d4+CHA HP ระยะ 60 ฟุต — ยืดหยุ่นมาก ใช้ตอน ally ล้มลง แล้วยังโจมตีต่อได้" },
      { id: "tashashl", name: "Tasha's Hideous Laughter", icon: "🤣", school: "Enchantment", range: "30ft", desc: "บังคับศัตรูหัวเราะล้มลง prone", detail: "WIS save — ล้มหัวเราะ prone + incapacitated — concentration 1 นาที — WIS save ใหม่ทุกรอบถ้า damaged — ดีมาก CC" },
      { id: "dissonantwhispers", name: "Dissonant Whispers", icon: "👂", school: "Enchantment", range: "60ft", desc: "กระซิบลับ บังคับวิ่งหนี OA", detail: "WIS save — 3d6 psychic + ต้องใช้ reaction วิ่งหนีไกลสุด — โอกาสโจมตี Opportunity Attack จาก party!" },
      { id: "thunderwave_b", name: "Thunderwave", icon: "💥", school: "Evocation", range: "15ft cube", desc: "ระเบิดผลักศัตรูออก", detail: "15 ฟุต cube รอบตัว 2d8 thunder + ผลักออก 10 ฟุต — CON save ครึ่ง — ดีตอนถูกล้อม" },
      { id: "sleep_b", name: "Sleep", icon: "💤", school: "Enchantment", range: "90ft", desc: "ทำให้กลุ่มศัตรูหลับ", detail: "ทอย 5d8 เปรียบกับ HP ศัตรู — HP น้อยสุดหลับก่อน — ดีมากกับศัตรูกลุ่มเล็ก HP ต่ำ" },
      { id: "charm_person_b", name: "Charm Person", icon: "💖", school: "Enchantment", range: "30ft", desc: "ทำให้คนมองว่าคุณเป็นมิตร", detail: "WIS save — มองคุณเป็น friendly acquaintance 1 ชั่วโมง — Bard ใช้ CHA DC — ดีใน roleplay และเจรจา" },
    ],
  },
  paladin: {
    cantrips: [],
    level1: [
      { id: "bless_p", name: "Bless", icon: "✨", school: "Enchantment", range: "30ft", desc: "+1d4 attack และ save ให้ 3 คน", detail: "3 สิ่งมีชีวิตได้ +1d4 บน attack roll และ saving throw — concentration 1 นาที — buff ดีที่สุด level 1 ใน D&D" },
      { id: "command_p", name: "Command", icon: "📢", school: "Enchantment", range: "60ft", desc: "สั่ง 1 คำ บังคับศัตรู 1 รอบ", detail: "WIS save — สั่ง Flee, Grovel, Halt, Drop, Approach — ทำให้ศัตรูเสียรอบโจมตี — ดีใน roleplay ด้วย" },
      { id: "divinesmite_p", name: "Divine Smite", icon: "⚡", school: "Evocation", range: "Self", desc: "ใช้ slot เพิ่ม radiant damage ตอน hit", detail: "ไม่ใช่ spell แต่เป็น feature! — ตอน hit ใช้ slot เพิ่ม 2d8 radiant per slot level — ทำ 3d8 กับ undead/fiend" },
      { id: "shieldoffaith_p", name: "Shield of Faith", icon: "🛡️", school: "Abjuration", range: "60ft", desc: "+2 AC ให้ ally ตลอด 10 นาที", detail: "Bonus action — +2 AC ให้ตัวเองหรือ ally — concentration 10 นาที — ดีปกป้อง frontline party" },
      { id: "wrathful_p", name: "Wrathful Smite", icon: "😡", school: "Evocation", range: "Self", desc: "+1d6 psychic + ทำให้ศัตรูกลัว", detail: "concentration — ตอน hit เพิ่ม 1d6 psychic + WIS save หรือ frightened — frightened ทำ disadvantage และต้องวิ่งหนี" },
      { id: "cure_wounds_p", name: "Cure Wounds", icon: "💚", school: "Evocation", range: "Touch", desc: "รักษา HP ด้วยการสัมผัส", detail: "รักษา 1d8+CHA HP — Paladin ใช้ CHA modifier — Lay on Hands ก็ใช้รักษาได้โดยไม่ต้องใช้ slot" },
      { id: "heroism", name: "Heroism", icon: "🦁", school: "Enchantment", range: "Touch", desc: "ป้องกัน frightened + Temp HP ทุกรอบ", detail: "concentration 1 นาที — ป้องกัน frightened — รับ CHA modifier temp HP ต้นรอบทุกรอบ — ดีมากสำหรับ frontliner" },
    ],
  },
  ranger: {
    cantrips: [],
    level1: [
      { id: "huntersmark", name: "Hunter's Mark", icon: "🎯", school: "Divination", range: "90ft", desc: "มาร์คเป้า เพิ่ม 1d6 ทุก hit", detail: "Bonus action — เพิ่ม 1d6 damage ทุก hit — advantage Perception/Survival ตาม prey — เปลี่ยน mark ได้ถ้า prey ตาย — spell หลักของ Ranger" },
      { id: "fogcloud", name: "Fog Cloud", icon: "🌫️", school: "Conjuration", range: "120ft", desc: "หมอกบังทัศนวิสัย 1 ชั่วโมง", detail: "Sphere 20 ฟุต heavily obscured — concentration 1 ชั่วโมง — ดีซ่อนตัว สร้างกำแพงควัน หรือหนีจากศัตรู" },
      { id: "goodberry", name: "Goodberry", icon: "🫐", school: "Transmutation", range: "Touch", desc: "10 ลูกผลไม้ รักษา 1 HP / ลูก", detail: "สร้าง 10 berries — แต่ละลูกกิน รักษา 1 HP และหายหิว — เก็บได้ 24 ชั่วโมง — healing resource ยอดเยี่ยมนอก combat" },
      { id: "animal_friendship_r", name: "Animal Friendship", icon: "🐾", school: "Enchantment", range: "30ft", desc: "ทำให้สัตว์มองคุณเป็นมิตร", detail: "WIS save — สัตว์ไม่โจมตีคุณ 24 ชั่วโมง — ใช้กับสัตว์ INT ≤3 — ดีในธรรมชาติ wilderness" },
      { id: "speak_with_animals_r", name: "Speak with Animals", icon: "🐺", school: "Divination", range: "Self", desc: "คุยกับสัตว์ได้ 10 นาที ritual", detail: "Ritual — คุยกับสัตว์ได้ 10 นาที — ถามเรื่องพื้นที่ ศัตรู อันตราย — ดี scouting ก่อนเข้า dungeon" },
      { id: "cure_wounds_r", name: "Cure Wounds", icon: "💚", school: "Evocation", range: "Touch", desc: "รักษา HP ด้วยการสัมผัส", detail: "รักษา 1d8+WIS HP สัมผัส — Ranger ใช้ WIS modifier — ดีในธรรมชาติที่ไม่มี Cleric" },
      { id: "ensnaring_strike", name: "Ensnaring Strike", icon: "🕸️", school: "Conjuration", range: "Self", desc: "ตี แล้วรัดศัตรูด้วยเถาวัลย์", detail: "Bonus action — ตอน hit เถาวัลย์รัดศัตรู STR save หรือ restrained — restrained แล้วโดน 1d6 piercing ต้นรอบ — ดีควบคุม" },
    ],
  },
  sorcerer: {
    cantrips: [
      { id: "firebolt_s", name: "Fire Bolt", icon: "🔥", school: "Evocation", range: "120ft", desc: "ยิงลูกไฟ 1d10 fire damage", detail: "Ranged spell attack ระยะ 120 ฟุต ทำ 1d10 fire damage — cantrip หลักสำหรับ damage — Twinned Spell ยิงได้ 2 เป้า" },
      { id: "rayoffrost_s", name: "Ray of Frost", icon: "❄️", school: "Evocation", range: "60ft", desc: "น้ำแข็ง ชะลอศัตรู 10 ฟุต", detail: "1d8 cold damage — ลดความเร็วศัตรู 10 ฟุต — ดีควบคุมการเคลื่อนที่ + Twinned Spell ใช้ได้" },
      { id: "minorillusion_s", name: "Minor Illusion", icon: "🎭", school: "Illusion", range: "30ft", desc: "สร้างภาพหรือเสียงลวงตา", detail: "สร้าง illusion เสียงหรือภาพ 5 ฟุต — ใช้ diversion เบี่ยงเบนความสนใจหรือ roleplay" },
      { id: "shockinggrasp_s", name: "Shocking Grasp", icon: "⚡", school: "Evocation", range: "Touch", desc: "ไฟฟ้าสัมผัส ป้องกัน reaction", detail: "1d8 lightning สัมผัส — ป้องกัน reaction ศัตรู — ดีหนีจากศัตรูที่จะตาม Opportunity Attack" },
      { id: "prestidigitation_s", name: "Prestidigitation", icon: "✨", school: "Transmutation", range: "10ft", desc: "เวทย์ลูกเล่นอเนกประสงค์", detail: "ทำกลไฟ ทำความสะอาด สร้างเสียง กลิ่น รส — roleplay utility สำหรับ Sorcerer ผู้มีเสน่ห์" },
      { id: "mending_s", name: "Mending", icon: "🔧", school: "Transmutation", range: "Touch", desc: "ซ่อมของแตกหักได้", detail: "ซ่อมวัตถุชิ้นเล็กที่แตกหัก — ใช้ใน roleplay ซ่อมอาวุธ เกราะ หรือของมีค่า — ใช้เวลา 1 นาที" },
      { id: "light_s", name: "Light", icon: "💡", school: "Evocation", range: "Touch", desc: "วัตถุส่องแสง 20 ฟุต 1 ชั่วโมง", detail: "วัตถุส่องแสงรัศมี 20 ฟุต นาน 1 ชั่วโมง — ใช้เดิน dungeon ในความมืด" },
    ],
    level1: [
      { id: "magicmissile_s", name: "Magic Missile", icon: "🎯", school: "Evocation", range: "120ft", desc: "3 ลูกดาว ไม่พลาด force damage", detail: "3 ลูก แต่ละทำ 1d4+1 force — ไม่ต้องทอย attack — โดนทุกครั้ง — Twinned/Empower ไม่ได้ แต่ Quicken ดีมาก" },
      { id: "burninghands_s", name: "Burning Hands", icon: "🔥", school: "Evocation", range: "15ft cone", desc: "พ่นไฟ cone AoE 3d6 fire", detail: "DEX save — 3d6 fire damage — Sorcerer + Quicken Spell ยิง 2 ครั้งต่อรอบ — ดีสำหรับ AoE ในช่วงแรก" },
      { id: "sleep_s", name: "Sleep", icon: "💤", school: "Enchantment", range: "90ft", desc: "ทำให้กลุ่มศัตรูหลับ", detail: "ทอย 5d8 เปรียบกับ HP ศัตรู — HP น้อยสุดหลับก่อน — ดีมาก CC ในช่วงแรกเกม" },
      { id: "shield_s", name: "Shield", icon: "🛡️", school: "Abjuration", range: "Self", desc: "Reaction +5 AC จนถึงเทิร์นถัดไป", detail: "Reaction — +5 AC ป้องกันการโจมตีนั้น — ป้องกัน Magic Missile ด้วย — สำคัญมากสำหรับ Sorcerer AC ต่ำ" },
      { id: "charmeperson_s", name: "Charm Person", icon: "💖", school: "Enchantment", range: "30ft", desc: "ทำให้คนมองว่าคุณเป็นมิตร", detail: "WIS save — มองคุณเป็น friendly 1 ชั่วโมง — Sorcerer CHA สูง ดี roleplay และเจรจา" },
      { id: "mage_armor_s", name: "Mage Armor", icon: "🧥", school: "Abjuration", range: "Touch", desc: "AC 13+DEX นาน 8 ชั่วโมง", detail: "AC = 13+DEX modifier 8 ชั่วโมง — จำเป็นมากสำหรับ Sorcerer ที่ไม่สวมเกราะ" },
      { id: "chromatic_orb", name: "Chromatic Orb", icon: "🌈", school: "Evocation", range: "90ft", desc: "เลือก element ทำ 3d8 damage", detail: "Ranged spell attack — เลือก acid, cold, fire, lightning, poison, thunder — 3d8 damage — ยืดหยุ่นสูง ชน weakness ศัตรู" },
    ],
  },
};

const SKILL_DESCS = {
  "Acrobatics": "ทรงตัว ไต่ กระโดด ใช้ DEX",
  "Animal Handling": "สื่อสารและควบคุมสัตว์ ใช้ WIS",
  "Arcana": "ความรู้เรื่องเวทย์มนตร์ ใช้ INT",
  "Athletics": "ปีนป่าย ว่ายน้ำ กระโดด ใช้ STR",
  "Deception": "โกหก หลอกลวง ปลอมตัว ใช้ CHA",
  "History": "ความรู้ประวัติศาสตร์ ใช้ INT",
  "Insight": "อ่านใจคน จับโกหก ใช้ WIS",
  "Intimidation": "ข่มขู่ คุกคาม ใช้ CHA",
  "Investigation": "ค้นหาเบาะแส วิเคราะห์ ใช้ INT",
  "Medicine": "รักษาบาดแผล วินิจฉัยโรค ใช้ WIS",
  "Nature": "ความรู้สัตว์ พืช ภูมิประเทศ ใช้ INT",
  "Perception": "ตรวจจับสิ่งแวดล้อม ฟัง มอง ใช้ WIS",
  "Performance": "ร้องเพลง แสดง เล่นดนตรี ใช้ CHA",
  "Persuasion": "โน้มน้าว เจรจา ใช้ CHA",
  "Religion": "ความรู้เทพเจ้าและพิธีกรรม ใช้ INT",
  "Sleight of Hand": "ล้วงกระเป๋า ซ่อนของ ใช้ DEX",
  "Stealth": "แอบซ่อน เคลื่อนที่เงียบ ใช้ DEX",
  "Survival": "ล่าสัตว์ นำทาง ตั้งแคมป์ ใช้ WIS",
};

const ALIGNMENTS = [
  { id: "lg", name: "Lawful Good", short: "LG", color: "#f0e68c", desc: "ทำตามกฎ ช่วยเหลือผู้อื่น เช่น Paladin ผู้ซื่อสัตย์" },
  { id: "ng", name: "Neutral Good", short: "NG", color: "#90ee90", desc: "ช่วยเหลือผู้อื่นเป็นหลัก ไม่ยึดกฎหรืออิสรภาพ" },
  { id: "cg", name: "Chaotic Good", short: "CG", color: "#87ceeb", desc: "ทำดีตามใจ ไม่ชอบกฎ เช่น Robin Hood" },
  { id: "ln", name: "Lawful Neutral", short: "LN", color: "#dda0dd", desc: "ทำตามกฎเสมอ ไม่ว่าจะดีหรือชั่ว เช่น นักกฎหมาย" },
  { id: "n", name: "True Neutral", short: "N", color: "#d3d3d3", desc: "รักษาสมดุล ไม่เอียงข้างใด เช่น Druid" },
  { id: "cn", name: "Chaotic Neutral", short: "CN", color: "#f4a460", desc: "ทำตามใจตัวเอง อิสระสุดๆ ไม่สนกฎหรือศีลธรรม" },
  { id: "le", name: "Lawful Evil", short: "LE", color: "#cd5c5c", desc: "ใช้กฎและระเบียบเพื่อผลประโยชน์ตัวเอง เช่น เผด็จการ" },
  { id: "ne", name: "Neutral Evil", short: "NE", color: "#888", desc: "ทำชั่วเพื่อตัวเอง ไม่สนกฎหรืออิสรภาพ" },
  { id: "ce", name: "Chaotic Evil", short: "CE", color: "#8b0000", desc: "ทำลายล้างตามอำเภอใจ ไม่มีระเบียบหรือศีลธรรมใดๆ" },
];

const BACKGROUNDS = [
  { id: "acolyte", name: "Acolyte", icon: "⛪", desc: "เคยรับใช้วัดหรือเทพเจ้า", skills: ["Insight", "Religion"], feature: "Shelter of the Faithful", featureDesc: "วัดของเทพที่คุณนับถือให้ที่พักฟรีและรักษาได้" },
  { id: "soldier", name: "Soldier", icon: "🪖", desc: "อดีตทหารผ่านศึก", skills: ["Athletics", "Intimidation"], feature: "Military Rank", featureDesc: "ทหารในพื้นที่รู้จัก rank คุณ ปฏิบัติตามในบางสถานการณ์" },
  { id: "criminal", name: "Criminal", icon: "🔓", desc: "มีอดีตอันมืดหม่น", skills: ["Deception", "Stealth"], feature: "Criminal Contact", featureDesc: "มี contact ใต้ดิน ติดต่อข้อมูลมืดได้ทุกที่" },
  { id: "noble", name: "Noble", icon: "👑", desc: "ลูกหลานตระกูลสูงศักดิ์", skills: ["History", "Persuasion"], feature: "Position of Privilege", featureDesc: "คนชั้นสูงมักต้อนรับ เข้าถึงพื้นที่ restricted ได้บ้าง" },
  { id: "sage", name: "Sage", icon: "📚", desc: "นักวิชาการผู้แสวงหาความรู้", skills: ["Arcana", "History"], feature: "Researcher", featureDesc: "รู้ว่าจะหาข้อมูลที่ไหน ถ้าไม่รู้เองก็รู้ว่าถามใคร" },
  { id: "outlander", name: "Outlander", icon: "🏔️", desc: "ใช้ชีวิตในป่าและธรรมชาติ", skills: ["Athletics", "Survival"], feature: "Wanderer", featureDesc: "จำแผนที่ได้แม่นยำ หาอาหารและน้ำในป่าสำหรับ 6 คน" },
  { id: "folk_hero", name: "Folk Hero", icon: "🌾", desc: "วีรบุรุษจากชนบท ชาวบ้านรู้จัก", skills: ["Animal Handling", "Survival"], feature: "Rustic Hospitality", featureDesc: "ชาวบ้านทั่วไปให้ที่พักอาหารและซ่อนตัวจากศัตรู" },
  { id: "charlatan", name: "Charlatan", icon: "🎪", desc: "นักต้มตุ๋น ปลอมตัวเก่ง", skills: ["Deception", "Sleight of Hand"], feature: "False Identity", featureDesc: "มีตัวตนปลอมสำรองพร้อมเอกสารที่ดูน่าเชื่อถือ" },
  { id: "entertainer", name: "Entertainer", icon: "🎭", desc: "นักแสดงผู้สร้างความบันเทิง", skills: ["Acrobatics", "Performance"], feature: "By Popular Demand", featureDesc: "แสดงในสถานที่บันเทิง ได้ที่พักและอาหารฟรีเป็นการตอบแทน" },
  { id: "hermit", name: "Hermit", icon: "🧘", desc: "ฤๅษีผู้ค้นพบความลับ", skills: ["Medicine", "Religion"], feature: "Discovery", featureDesc: "ค้นพบความลับยิ่งใหญ่ขณะโดดเดี่ยว — DM กำหนด" },
];

const STAT_KEYS = ["str", "dex", "con", "int", "wis", "cha"];
const STAT_LABELS = { str: "STR", dex: "DEX", con: "CON", int: "INT", wis: "WIS", cha: "CHA" };
const STAT_NAMES = { str: "Strength", dex: "Dexterity", con: "Constitution", int: "Intelligence", wis: "Wisdom", cha: "Charisma" };
const BASE_STATS = { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 };
const POINT_BUY_COSTS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 };
const TOTAL_POINTS = 27;

const CASTER_CLASSES = ["wizard","cleric","druid","warlock","bard","paladin","ranger","sorcerer"];

function modifier(score) { return Math.floor((score - 10) / 2); }
function modStr(score) { const m = modifier(score); return (m >= 0 ? "+" : "") + m; }

const STEPS = ["เผ่าพันธุ์","อาชีพ","ภูมิหลัง","Spells","สถิติ","Alignment","โปรไฟล์","สรุป"];

export default function App() {
  const [step, setStep] = useState(0);
  const [char, setChar] = useState({
    name: "", race: null, cls: null, background: null, alignment: null,
    stats: { ...BASE_STATS }, age: "", appearance: "", backstory: "",
    selectedCantrips: [], selectedSpells: [],
  });

  const usedPoints = STAT_KEYS.reduce((sum, k) => sum + (POINT_BUY_COSTS[char.stats[k]] || 0), 0);
  const remainingPoints = TOTAL_POINTS - usedPoints;

  const totalStats = (k) => {
    const race = RACES.find(r => r.id === char.race);
    return char.stats[k] + (race?.bonuses[k] || 0);
  };

  const selectedRace = RACES.find(r => r.id === char.race);
  const selectedClass = CLASSES.find(c => c.id === char.cls);
  const selectedBg = BACKGROUNDS.find(b => b.id === char.background);
  const selectedAlign = ALIGNMENTS.find(a => a.id === char.alignment);

  const isCaster = selectedClass && CASTER_CLASSES.includes(selectedClass.id);
  const spellData = selectedClass ? SPELL_DATA[selectedClass.id] : null;

  const cantripLimit = (() => {
    if (!isCaster) return 0;
    if (["wizard","cleric","druid","bard","warlock","sorcerer"].includes(selectedClass?.id)) return 3;
    return 0;
  })();
  const spellLimit = isCaster ? 2 : 0;

  const toggleSpell = (id, setKey, limit) => {
    setChar(c => {
      const arr = c[setKey];
      if (arr.includes(id)) return { ...c, [setKey]: arr.filter(x => x !== id) };
      if (arr.length >= limit) return c;
      return { ...c, [setKey]: [...arr, id] };
    });
  };

  const canNext = () => {
    if (step === 0) return char.race !== null;
    if (step === 1) return char.cls !== null;
    if (step === 2) return char.background !== null;
    if (step === 3) return true;
    if (step === 4) return true;
    if (step === 5) return char.alignment !== null;
    if (step === 6) return char.name.trim() !== "";
    return true;
  };

  const maxHP = () => {
    if (!selectedClass) return 0;
    const hitDie = parseInt(selectedClass.hitDie.replace("d", ""));
    return hitDie + modifier(totalStats("con"));
  };

  const profBonus = 2;

  const applyStandard = () => {
    if (!selectedClass?.statTip) return;
    const s = selectedClass.statTip.standard;
    setChar(c => ({ ...c, stats: { str: s.str, dex: s.dex, con: s.con, int: s.int, wis: s.wis, cha: s.cha } }));
  };

  const resetChar = () => {
    setChar({ name: "", race: null, cls: null, background: null, alignment: null, stats: { ...BASE_STATS }, age: "", appearance: "", backstory: "", selectedCantrips: [], selectedSpells: [] });
    setStep(0);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d0d", fontFamily: "'Cinzel','Georgia',serif", color: "#e8d5a3" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(180deg,#1a0a00 0%,#0d0d0d 100%)", borderBottom: "1px solid #5c3d11", padding: "20px 24px 16px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <span style={{ fontSize: 28 }}>🐉</span>
            <div>
              <div style={{ fontSize: 11, letterSpacing: "0.3em", color: "#8b6914", textTransform: "uppercase" }}>Dungeons & Dragons 5th Edition</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#d4a017", lineHeight: 1.2 }}>Character Creator</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 0 }}>
            {STEPS.map((s, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center" }}>
                <div onClick={() => i < step && setStep(i)} style={{ height: 4, background: i <= step ? "#d4a017" : "#2a1a00", transition: "background 0.3s", cursor: i < step ? "pointer" : "default", marginBottom: 4 }} />
                <div style={{ fontSize: 8, color: i === step ? "#d4a017" : i < step ? "#8b6914" : "#3d2a00", letterSpacing: "0.03em" }}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "24px 16px 100px" }}>

        {/* STEP 0: Race */}
        {step === 0 && (
          <div>
            <SectionTitle icon="🧬" title="เลือกเผ่าพันธุ์" sub={`${RACES.length} เผ่าพันธุ์ — กำหนดลักษณะพื้นฐานและความสามารถพิเศษ`} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {RACES.map(race => (
                <Card key={race.id} selected={char.race === race.id} onClick={() => setChar(c => ({ ...c, race: race.id }))}>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 28, lineHeight: 1 }}>{race.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: char.race === race.id ? "#d4a017" : "#e8d5a3" }}>{race.name}</div>
                      <div style={{ fontSize: 11, color: "#8b7355", marginBottom: 6 }}>{race.desc}</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                        {race.traits.slice(0, 2).map(t => <Tag key={t}>{t}</Tag>)}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* STEP 1: Class */}
        {step === 1 && (
          <div>
            <SectionTitle icon="⚔️" title="เลือกอาชีพ" sub={`${CLASSES.length} อาชีพ — กำหนดบทบาทและความสามารถในการต่อสู้`} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {CLASSES.map(cls => (
                <Card key={cls.id} selected={char.cls === cls.id} onClick={() => setChar(c => ({ ...c, cls: cls.id, selectedCantrips: [], selectedSpells: [] }))}>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ fontSize: 28, lineHeight: 1 }}>{cls.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: char.cls === cls.id ? "#d4a017" : "#e8d5a3" }}>{cls.name}</div>
                      <div style={{ fontSize: 11, color: "#8b7355", marginBottom: 4 }}>{cls.desc}</div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <Tag>{cls.hitDie} HP</Tag>
                        <Tag>{cls.role}</Tag>
                        {CASTER_CLASSES.includes(cls.id) && <Tag color="#1a1040">✨ Spellcaster</Tag>}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            {selectedClass && (
              <div style={{ marginTop: 12, background: "#0f1a0f", border: "1px solid #2d5a2d", borderRadius: 8, padding: 12 }}>
                <div style={{ fontSize: 11, color: "#4caf50", marginBottom: 6 }}>📌 Primary Stat: {selectedClass.primary.join(" / ")}</div>
                <div style={{ fontSize: 11, color: "#4caf50" }}>🛡️ Saving Throws: {selectedClass.saves.join(" + ")}</div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Background */}
        {step === 2 && (
          <div>
            <SectionTitle icon="📜" title="เลือกภูมิหลัง" sub={`${BACKGROUNDS.length} ภูมิหลัง — บอกว่าตัวละครมาจากไหนและมีทักษะอะไรติดตัวมา`} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {BACKGROUNDS.map(bg => (
                <Card key={bg.id} selected={char.background === bg.id} onClick={() => setChar(c => ({ ...c, background: bg.id }))}>
                  <div style={{ display: "flex", gap: 10 }}>
                    <span style={{ fontSize: 28 }}>{bg.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: char.background === bg.id ? "#d4a017" : "#e8d5a3" }}>{bg.name}</div>
                      <div style={{ fontSize: 11, color: "#8b7355", marginBottom: 6 }}>{bg.desc}</div>
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 4 }}>
                        {bg.skills.map(s => <Tag key={s}>{s}</Tag>)}
                        <Tag color="#5c3d11">⭐ {bg.feature}</Tag>
                      </div>
                      <div style={{ fontSize: 10, color: "#5c4030" }}>{bg.featureDesc}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Spells */}
        {step === 3 && (
          <div>
            <SectionTitle icon="📖" title="เลือก Spells" sub={isCaster ? `เลือก Cantrip และ Spell Level 1 สำหรับ ${selectedClass?.name}` : "อาชีพนี้ไม่ใช้เวทย์มนตร์"} />
            {!isCaster ? (
              <div style={{ background: "#1a0a00", border: "1px solid #3d2a00", borderRadius: 12, padding: 32, textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>{selectedClass?.icon}</div>
                <div style={{ fontSize: 16, color: "#d4a017", fontWeight: 700, marginBottom: 8 }}>{selectedClass?.name} ไม่ใช้เวทย์มนตร์</div>
                <div style={{ fontSize: 13, color: "#5c4030" }}>อาชีพนี้ใช้พลังจากร่างกายและทักษะการต่อสู้แทน<br/>กด ถัดไป เพื่อไปตั้งค่า Ability Scores</div>
              </div>
            ) : (
              <div>
                {spellData?.cantrips?.length > 0 && (
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <div style={{ fontSize: 13, letterSpacing: "0.15em", color: "#8b6914" }}>✦ CANTRIPS (at-will)</div>
                      <div style={{ fontSize: 11, background: char.selectedCantrips.length >= cantripLimit ? "#1a3a1a" : "#2a1a00", border: `1px solid ${char.selectedCantrips.length >= cantripLimit ? "#4caf50" : "#3d2a00"}`, borderRadius: 20, padding: "3px 10px", color: char.selectedCantrips.length >= cantripLimit ? "#4caf50" : "#8b7355" }}>
                        {char.selectedCantrips.length}/{cantripLimit} เลือกแล้ว
                      </div>
                    </div>
                    <div style={{ fontSize: 11, color: "#5c4030", marginBottom: 10, background: "#120800", padding: "8px 12px", borderRadius: 6, border: "1px solid #2a1a00" }}>
                      💡 Cantrip ใช้ได้ไม่จำกัดครั้ง ไม่ต้องใช้ spell slot — เลือก {cantripLimit} อัน
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      {spellData.cantrips.map(sp => {
                        const sel = char.selectedCantrips.includes(sp.id);
                        const disabled = !sel && char.selectedCantrips.length >= cantripLimit;
                        return (
                          <SpellCard key={sp.id} spell={sp} selected={sel} disabled={disabled}
                            onClick={() => !disabled && toggleSpell(sp.id, "selectedCantrips", cantripLimit)} />
                        );
                      })}
                    </div>
                  </div>
                )}
                {spellData?.level1?.length > 0 && (
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <div style={{ fontSize: 13, letterSpacing: "0.15em", color: "#8b6914" }}>✦ SPELLS LEVEL 1</div>
                      <div style={{ fontSize: 11, background: char.selectedSpells.length >= spellLimit ? "#1a3a1a" : "#2a1a00", border: `1px solid ${char.selectedSpells.length >= spellLimit ? "#4caf50" : "#3d2a00"}`, borderRadius: 20, padding: "3px 10px", color: char.selectedSpells.length >= spellLimit ? "#4caf50" : "#8b7355" }}>
                        {char.selectedSpells.length}/{spellLimit} เลือกแล้ว
                      </div>
                    </div>
                    <div style={{ fontSize: 11, color: "#5c4030", marginBottom: 10, background: "#120800", padding: "8px 12px", borderRadius: 6, border: "1px solid #2a1a00" }}>
                      💡 Spells ใช้ Spell Slot — level 1 ได้ 2 slot ต่อ Long Rest — เลือก {spellLimit} spell
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      {spellData.level1.map(sp => {
                        const sel = char.selectedSpells.includes(sp.id);
                        const disabled = !sel && char.selectedSpells.length >= spellLimit;
                        return (
                          <SpellCard key={sp.id} spell={sp} selected={sel} disabled={disabled}
                            onClick={() => !disabled && toggleSpell(sp.id, "selectedSpells", spellLimit)} />
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* STEP 4: Stats */}
        {step === 4 && (
          <div>
            <SectionTitle icon="🎲" title="กระจายคะแนน Ability Scores" sub="ใช้ระบบ Point Buy — มีทั้งหมด 27 แต้ม" />
            {selectedClass?.statTip && (
              <div style={{ background: "#0f1a0f", border: "1px solid #2d5a2d", borderRadius: 10, padding: 14, marginBottom: 14 }}>
                <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#4caf50", marginBottom: 8 }}>💡 แนะนำสำหรับ {selectedClass.name}</div>
                <div style={{ fontSize: 12, color: "#90cc90", marginBottom: 8 }}>{selectedClass.statTip.note}</div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
                  {selectedClass.statTip.priority.map((p, i) => (
                    <span key={i} style={{ background: "#1a3a1a", border: "1px solid #3d7a3d", borderRadius: 20, padding: "3px 10px", fontSize: 11, color: "#90cc90" }}>
                      {i + 1}. {p}
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                  {STAT_KEYS.map(k => (
                    <div key={k} style={{ background: "#0a1a0a", border: "1px solid #2d5a2d", borderRadius: 6, padding: "4px 8px", textAlign: "center" }}>
                      <div style={{ fontSize: 9, color: "#4caf50" }}>{STAT_LABELS[k]}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#90cc90" }}>{selectedClass.statTip.standard[k]}</div>
                    </div>
                  ))}
                </div>
                <button onClick={applyStandard} style={{ width: "100%", padding: "8px", background: "#1a3a1a", border: "1px solid #4caf50", borderRadius: 6, color: "#4caf50", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
                  ✓ ใช้ค่าที่แนะนำนี้เลย
                </button>
              </div>
            )}
            <div style={{ background: "#1a0a00", border: "1px solid #3d2a00", borderRadius: 8, padding: "12px 16px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 11, color: "#8b6914", letterSpacing: "0.1em" }}>POINTS REMAINING</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: remainingPoints < 0 ? "#cd5c5c" : remainingPoints === 0 ? "#4caf50" : "#d4a017", lineHeight: 1 }}>
                  {remainingPoints} <span style={{ fontSize: 14, color: "#8b7355" }}>/ 27</span>
                </div>
              </div>
              {remainingPoints === 0 && <div style={{ background: "#1a3a1a", border: "1px solid #4caf50", borderRadius: 6, padding: "6px 12px", fontSize: 12, color: "#4caf50" }}>✓ พร้อมแล้ว</div>}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {STAT_KEYS.map(k => {
                const val = char.stats[k];
                const total = totalStats(k);
                const raceBon = selectedRace?.bonuses[k] || 0;
                const isPrimary = selectedClass?.statTip?.priority?.some(p => p.toUpperCase().includes(STAT_LABELS[k]));
                const canUp = val < 15 && remainingPoints >= ((POINT_BUY_COSTS[val + 1] || 99) - (POINT_BUY_COSTS[val] || 0));
                const canDown = val > 8;
                return (
                  <div key={k} style={{ background: "#150800", border: `1px solid ${isPrimary ? "#5c3d00" : "#3d2a00"}`, borderRadius: 8, padding: 12, position: "relative" }}>
                    {isPrimary && <div style={{ position: "absolute", top: 6, right: 8, fontSize: 9, color: "#d4a017", background: "#2a1500", borderRadius: 10, padding: "1px 6px" }}>★ Primary</div>}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: "#e8d5a3" }}>{STAT_LABELS[k]}</div>
                        <div style={{ fontSize: 10, color: "#5c4030" }}>{STAT_NAMES[k]}</div>
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 28, fontWeight: 700, color: "#d4a017", lineHeight: 1 }}>{total}</div>
                        <div style={{ fontSize: 11, color: "#4caf50" }}>{modStr(total)}</div>
                      </div>
                    </div>
                    {raceBon > 0 && <div style={{ fontSize: 10, color: "#8b6914", marginBottom: 6 }}>Base {val} + Race +{raceBon}</div>}
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <button onClick={() => { if (canDown) setChar(c => ({ ...c, stats: { ...c.stats, [k]: c.stats[k] - 1 } })); }}
                        style={{ width: 28, height: 28, borderRadius: 4, border: "1px solid #3d2a00", background: canDown ? "#2a1500" : "#111", color: canDown ? "#d4a017" : "#3d2a00", cursor: canDown ? "pointer" : "not-allowed", fontSize: 16 }}>−</button>
                      <div style={{ flex: 1, textAlign: "center", fontSize: 18, fontWeight: 600, color: "#e8d5a3" }}>{val}</div>
                      <button onClick={() => { if (canUp) setChar(c => ({ ...c, stats: { ...c.stats, [k]: c.stats[k] + 1 } })); }}
                        style={{ width: 28, height: 28, borderRadius: 4, border: "1px solid #3d2a00", background: canUp ? "#2a1500" : "#111", color: canUp ? "#d4a017" : "#3d2a00", cursor: canUp ? "pointer" : "not-allowed", fontSize: 16 }}>+</button>
                    </div>
                    <div style={{ marginTop: 6, height: 3, borderRadius: 2, background: "#2a1a00", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${((val - 8) / 7) * 100}%`, background: "#d4a017", transition: "width 0.2s" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: Alignment */}
        {step === 5 && (
          <div>
            <SectionTitle icon="⚖️" title="เลือก Alignment" sub="Alignment บอกแนวโน้มทางศีลธรรมของตัวละคร" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {ALIGNMENTS.map(a => (
                <div key={a.id} onClick={() => setChar(c => ({ ...c, alignment: a.id }))}
                  style={{ padding: "16px 12px", borderRadius: 8, textAlign: "center", cursor: "pointer",
                    border: char.alignment === a.id ? `2px solid ${a.color}` : "1px solid #2a1a00",
                    background: char.alignment === a.id ? "#1a0a00" : "#100700" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: a.color, margin: "0 auto 8px", opacity: char.alignment === a.id ? 1 : 0.4 }} />
                  <div style={{ fontSize: 11, fontWeight: 700, color: char.alignment === a.id ? a.color : "#5c4030" }}>{a.short}</div>
                  <div style={{ fontSize: 9, color: "#5c4030", marginTop: 2 }}>{a.name}</div>
                </div>
              ))}
            </div>
            {selectedAlign && (
              <div style={{ marginTop: 12, padding: 12, background: "#1a0a00", borderRadius: 8, border: `1px solid #2a1a00`, fontSize: 12, color: "#8b7355" }}>
                <strong style={{ color: selectedAlign.color }}>{selectedAlign.name}:</strong> {selectedAlign.desc}
              </div>
            )}
            <div style={{ marginTop: 8, padding: 12, background: "#1a0a00", borderRadius: 8, border: "1px solid #2a1a00", fontSize: 11, color: "#5c4030" }}>
              <strong style={{ color: "#d4a017" }}>Good</strong> = ช่วยเหลือผู้อื่น · <strong style={{ color: "#d4a017" }}>Evil</strong> = เห็นแก่ตัว · <strong style={{ color: "#d4a017" }}>Lawful</strong> = ทำตามกฎ · <strong style={{ color: "#d4a017" }}>Chaotic</strong> = อิสระ · <strong style={{ color: "#d4a017" }}>Neutral</strong> = สมดุล
            </div>
          </div>
        )}

        {/* STEP 6: Profile */}
        {step === 6 && (
          <div>
            <SectionTitle icon="🪪" title="สร้างโปรไฟล์ตัวละคร" sub="บอกรายละเอียดส่วนตัวของตัวละครคุณ" />
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Field label="ชื่อตัวละคร *">
                <input value={char.name} onChange={e => setChar(c => ({ ...c, name: e.target.value }))}
                  placeholder="ใส่ชื่อตัวละคร..."
                  style={{ width: "100%", background: "#150800", border: "1px solid #3d2a00", borderRadius: 6, padding: "10px 12px", color: "#e8d5a3", fontSize: 15, fontFamily: "inherit", outline: "none", boxSizing: "border-box" }} />
              </Field>
              <Field label="อายุ">
                <input value={char.age} onChange={e => setChar(c => ({ ...c, age: e.target.value }))}
                  placeholder={`เช่น ${selectedRace?.id === "elf" ? "150 ปี" : selectedRace?.id === "dwarf" ? "80 ปี" : "25 ปี"}`}
                  style={{ width: "100%", background: "#150800", border: "1px solid #3d2a00", borderRadius: 6, padding: "10px 12px", color: "#e8d5a3", fontSize: 14, fontFamily: "inherit", outline: "none", boxSizing: "border-box" }} />
              </Field>
              <Field label="รูปลักษณ์">
                <textarea value={char.appearance} onChange={e => setChar(c => ({ ...c, appearance: e.target.value }))}
                  placeholder="บรรยายหน้าตา, ผม, ดวงตา, ลักษณะเด่น, เครื่องแต่งกาย..."
                  rows={3}
                  style={{ width: "100%", background: "#150800", border: "1px solid #3d2a00", borderRadius: 6, padding: "10px 12px", color: "#e8d5a3", fontSize: 14, fontFamily: "inherit", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
              </Field>
              <Field label="ประวัติตัวละคร">
                <textarea value={char.backstory} onChange={e => setChar(c => ({ ...c, backstory: e.target.value }))}
                  placeholder="บอกเล่าความเป็นมา แรงจูงใจ ความฝัน บาดแผลในใจ หรือเหตุการณ์สำคัญที่ทำให้ออกมาผจญภัย..."
                  rows={5}
                  style={{ width: "100%", background: "#150800", border: "1px solid #3d2a00", borderRadius: 6, padding: "10px 12px", color: "#e8d5a3", fontSize: 14, fontFamily: "inherit", outline: "none", resize: "vertical", boxSizing: "border-box" }} />
              </Field>
            </div>
          </div>
        )}

        {/* STEP 7: Summary */}
        {step === 7 && (
          <div>
            <SectionTitle icon="📋" title="Character Sheet" sub="ตัวละครของคุณพร้อมแล้ว!" />
            <div style={{ background: "linear-gradient(135deg,#1a0800 0%,#0d0500 100%)", border: "1px solid #5c3d11", borderRadius: 12, padding: 20, marginBottom: 16, textAlign: "center", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 0%,#5c3d1120 0%,transparent 70%)" }} />
              <div style={{ fontSize: 48, marginBottom: 8 }}>{selectedRace?.icon}{selectedClass?.icon}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: "#d4a017" }}>{char.name || "Unnamed Hero"}</div>
              <div style={{ fontSize: 13, color: "#8b7355", marginTop: 4 }}>
                {selectedRace?.name} · {selectedClass?.name} · {selectedBg?.name}
              </div>
              <div style={{ fontSize: 11, color: "#5c4030", marginTop: 2 }}>{selectedAlign?.name} · อายุ {char.age || "?"}</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 16 }}>
                <StatPill label="Max HP" value={maxHP()} />
                <StatPill label="Prof Bonus" value={`+${profBonus}`} />
                <StatPill label="Hit Die" value={selectedClass?.hitDie} />
                <StatPill label="AC Base" value={10 + modifier(totalStats("dex"))} />
              </div>
            </div>

            {/* Stats */}
            <div style={{ background: "#100700", border: "1px solid #2a1a00", borderRadius: 8, padding: 16, marginBottom: 12 }}>
              <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#8b6914", marginBottom: 10 }}>ABILITY SCORES</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 6 }}>
                {STAT_KEYS.map(k => (
                  <div key={k} style={{ textAlign: "center", background: "#1a0800", borderRadius: 6, padding: "8px 4px", border: "1px solid #2a1a00" }}>
                    <div style={{ fontSize: 9, color: "#5c4030" }}>{STAT_LABELS[k]}</div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: "#d4a017" }}>{totalStats(k)}</div>
                    <div style={{ fontSize: 11, color: "#8b6914" }}>{modStr(totalStats(k))}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Details */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
              <InfoBox title="Saving Throws" icon="🛡️">
                {selectedClass?.saves.map(s => <div key={s} style={{ fontSize: 12, color: "#e8d5a3", marginBottom: 2 }}>✓ {s}</div>)}
              </InfoBox>
              <InfoBox title="Skill Proficiencies" icon="🎯">
                {selectedBg?.skills.map(s => (
                  <div key={s} style={{ marginBottom: 4 }}>
                    <div style={{ fontSize: 12, color: "#e8d5a3" }}>✓ {s}</div>
                    <div style={{ fontSize: 10, color: "#5c4030" }}>{SKILL_DESCS[s]}</div>
                  </div>
                ))}
              </InfoBox>
            </div>

            {/* Background Feature */}
            {selectedBg && (
              <div style={{ marginBottom: 12 }}>
                <InfoBox title={`Background Feature: ${selectedBg.feature}`} icon="⭐">
                  <div style={{ fontSize: 12, color: "#8b7355" }}>{selectedBg.featureDesc}</div>
                </InfoBox>
              </div>
            )}

            {/* Spells Summary */}
            {isCaster && (char.selectedCantrips.length > 0 || char.selectedSpells.length > 0) && (
              <div style={{ marginBottom: 12 }}>
                <InfoBox title="Spells & Cantrips" icon="✨">
                  {char.selectedCantrips.length > 0 && (
                    <div style={{ marginBottom: 8 }}>
                      <div style={{ fontSize: 10, color: "#8b6914", marginBottom: 4 }}>CANTRIPS (AT-WILL)</div>
                      {char.selectedCantrips.map(id => {
                        const sp = spellData?.cantrips?.find(s => s.id === id);
                        return sp ? (
                          <div key={id} style={{ marginBottom: 6, background: "#1a0c1a", borderRadius: 6, padding: "6px 8px" }}>
                            <div style={{ fontSize: 12, color: "#c084fc" }}>{sp.icon} {sp.name} <span style={{ fontSize: 10, color: "#5c4030" }}>· {sp.school} · {sp.range}</span></div>
                            <div style={{ fontSize: 10, color: "#5c4030" }}>{sp.desc}</div>
                          </div>
                        ) : null;
                      })}
                    </div>
                  )}
                  {char.selectedSpells.length > 0 && (
                    <div>
                      <div style={{ fontSize: 10, color: "#8b6914", marginBottom: 4 }}>LEVEL 1 SPELLS (2 SLOTS)</div>
                      {char.selectedSpells.map(id => {
                        const sp = spellData?.level1?.find(s => s.id === id);
                        return sp ? (
                          <div key={id} style={{ marginBottom: 6, background: "#1a0c1a", borderRadius: 6, padding: "6px 8px" }}>
                            <div style={{ fontSize: 12, color: "#c084fc" }}>{sp.icon} {sp.name} <span style={{ fontSize: 10, color: "#5c4030" }}>· {sp.school} · {sp.range}</span></div>
                            <div style={{ fontSize: 10, color: "#5c4030" }}>{sp.desc}</div>
                          </div>
                        ) : null;
                      })}
                    </div>
                  )}
                </InfoBox>
              </div>
            )}

            {selectedRace?.traits.length > 0 && (
              <div style={{ marginBottom: 12 }}>
                <InfoBox title="Racial Traits" icon="🧬">
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {selectedRace.traits.map(t => <Tag key={t}>{t}</Tag>)}
                  </div>
                </InfoBox>
              </div>
            )}

            {char.appearance && (
              <div style={{ marginBottom: 12 }}>
                <InfoBox title="รูปลักษณ์" icon="👁️">
                  <div style={{ fontSize: 12, color: "#8b7355", lineHeight: 1.6 }}>{char.appearance}</div>
                </InfoBox>
              </div>
            )}

            {char.backstory && (
              <div style={{ marginBottom: 12 }}>
                <InfoBox title="ประวัติตัวละคร" icon="📖">
                  <div style={{ fontSize: 12, color: "#8b7355", lineHeight: 1.6 }}>{char.backstory}</div>
                </InfoBox>
              </div>
            )}

            <button onClick={resetChar}
              style={{ width: "100%", marginTop: 8, padding: "12px", background: "transparent", border: "1px solid #3d2a00", borderRadius: 8, color: "#8b7355", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>
              🔄 สร้างตัวละครใหม่
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      {step < 7 && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0d0500", borderTop: "1px solid #2a1500", padding: "12px 16px" }}>
          <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", gap: 10 }}>
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)}
                style={{ flex: 1, padding: "12px", background: "transparent", border: "1px solid #3d2a00", borderRadius: 8, color: "#8b7355", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>
                ← ย้อนกลับ
              </button>
            )}
            <button onClick={() => canNext() && setStep(s => s + 1)} disabled={!canNext()}
              style={{ flex: 2, padding: "12px", background: canNext() ? "linear-gradient(135deg,#8b4513,#5c2d00)" : "#1a0800", border: canNext() ? "1px solid #d4a017" : "1px solid #2a1a00", borderRadius: 8, color: canNext() ? "#d4a017" : "#3d2a00", cursor: canNext() ? "pointer" : "not-allowed", fontSize: 15, fontWeight: 700, fontFamily: "inherit" }}>
              {step === 6 ? "✨ สร้างตัวละคร" : "ถัดไป →"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Spell Card Component ─────────────────────────────────
function SpellCard({ spell, selected, disabled, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: selected ? "#1a0c1a" : disabled ? "#0a0a0a" : "#100710",
      border: selected ? "2px solid #a855f7" : "1px solid #2a1a2a",
      borderRadius: 8, padding: 10, cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.4 : 1, transition: "all 0.2s",
      boxShadow: selected ? "0 0 10px #a855f730" : "none"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
        <span style={{ fontSize: 20 }}>{spell.icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: selected ? "#c084fc" : "#e8d5a3", lineHeight: 1.2 }}>{spell.name}</div>
          <div style={{ fontSize: 9, color: "#5c4030" }}>{spell.school} · {spell.range}</div>
        </div>
        {selected && <div style={{ fontSize: 14, color: "#a855f7" }}>✓</div>}
      </div>
      <div style={{ fontSize: 11, color: "#8b7355", fontStyle: "italic", marginBottom: 4 }}>{spell.desc}</div>
      <div style={{ fontSize: 10, color: "#5c4030", lineHeight: 1.4, borderTop: "1px solid #2a1a2a", paddingTop: 4, marginTop: 2 }}>{spell.detail}</div>
    </div>
  );
}

// ─── Reusable Components ──────────────────────────────────
function SectionTitle({ icon, title, sub }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 22 }}>{icon}</span>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#d4a017" }}>{title}</div>
          <div style={{ fontSize: 12, color: "#5c4030" }}>{sub}</div>
        </div>
      </div>
    </div>
  );
}

function Card({ children, selected, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: selected ? "#1e0c00" : "#100700",
      border: selected ? "2px solid #d4a017" : "1px solid #2a1a00",
      borderRadius: 10, padding: 14, cursor: "pointer",
      transition: "all 0.2s", boxShadow: selected ? "0 0 12px #d4a01730" : "none"
    }}>
      {children}
    </div>
  );
}

function Tag({ children, color }) {
  return (
    <span style={{ background: color || "#1e1000", border: "1px solid #3d2a00", borderRadius: 4, padding: "2px 6px", fontSize: 10, color: "#8b7355" }}>
      {children}
    </span>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <div style={{ fontSize: 11, letterSpacing: "0.1em", color: "#8b6914", marginBottom: 6 }}>{label}</div>
      {children}
    </div>
  );
}

function StatPill({ label, value }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 20, fontWeight: 700, color: "#d4a017" }}>{value}</div>
      <div style={{ fontSize: 10, color: "#5c4030" }}>{label}</div>
    </div>
  );
}

function InfoBox({ title, icon, children }) {
  return (
    <div style={{ background: "#100700", border: "1px solid #2a1a00", borderRadius: 8, padding: 14 }}>
      <div style={{ fontSize: 11, letterSpacing: "0.15em", color: "#8b6914", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
        {icon} {title}
      </div>
      {children}
    </div>
  );
}
