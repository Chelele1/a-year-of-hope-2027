// Variables used by Scriptable.
// icon-color: blue; icon-glyph: book-open;
// A Year of HOPE 2027 — personal widget
// Source: A Year of Hope PDF, supplied by the user.
// Scripture quotations: Holy Bible, New International Version (NIV).
// Copyright © 1973, 1978, 1984, 2011 by Biblica Inc.
// Original artwork credited to Lilly Higg in the source PDF.
// This script reproduces only the supplied text for personal use.

const passages = [
  {
    "verse": "I wait for the Lord, my whole being waits, and in his word I put my HOPE.",
    "reference": "Psalm 130:5"
  },
  {
    "verse": "Always be prepared to give an answer to everyone who asks you to give the reason for the HOPE that you have.",
    "reference": "1 Peter 3:15"
  },
  {
    "verse": "Yes, my soul, find rest in God; my HOPE comes from him.",
    "reference": "Psalm 62:5"
  },
  {
    "verse": "Let us hold unswervingly to the HOPE we profess, for he who promised is faithful.",
    "reference": "Hebrews 10:23"
  },
  {
    "verse": "Be strong and take heart, all you who HOPE in the Lord.",
    "reference": "Psalm 31:24"
  },
  {
    "verse": "May your unfailing love be with us, Lord, even as we put our HOPE in you.",
    "reference": "Psalm 33:22"
  },
  {
    "verse": "There is surely a future HOPE for you, and your HOPE will not be cut off.",
    "reference": "Proverbs 23:18"
  },
  {
    "verse": "May the God of HOPE fill you with all joy and peace as you trust in him, so that you may overflow with HOPE by the power of the Holy Spirit.",
    "reference": "Romans 15:13"
  },
  {
    "verse": "Therefore my heart is glad and my tongue rejoices; my body also will rest in HOPE.",
    "reference": "Acts 2:26"
  },
  {
    "verse": "The Lord delights in those who fear him, who put their HOPE in his unfailing love.",
    "reference": "Psalm 147:11"
  },
  {
    "verse": "The Lord is good to those whose HOPE is in him, to the one who seeks him;",
    "reference": "Lamentations 3:25"
  },
  {
    "verse": "And we boast in the HOPE of the glory of God.",
    "reference": "Romans 5:2"
  },
  {
    "verse": "But we also glory in our sufferings, because we know that suffering produces perseverance; perseverance, character; and character, HOPE.",
    "reference": "Romans 5:3-4"
  },
  {
    "verse": "Be joyful in HOPE, patient in affliction, faithful in prayer.",
    "reference": "Romans 12:12"
  },
  {
    "verse": "For through the Spirit we eagerly await by faith the righteousness for which we HOPE.",
    "reference": "Galatians 5:5"
  },
  {
    "verse": "Now faith is confidence in what we HOPE for and assurance about what we do not see.",
    "reference": "Hebrews 11:1"
  },
  {
    "verse": "There is one body and one Spirit, just as you were called to one HOPE when you were called;",
    "reference": "Ephesians 4:4"
  },
  {
    "verse": "God has chosen to make known among the Gentiles the glorious riches of this mystery, which is Christ in you, the HOPE of glory.",
    "reference": "Colossians 1:27"
  },
  {
    "verse": "Guide me in your truth and teach me, for you are God my Savior, and my HOPE is in you all day long.",
    "reference": "Psalm 25:5"
  },
  {
    "verse": "I have much to write to you, but I do not want to use paper and ink. Instead, I HOPE to visit you and talk with you face to face, so that our joy may be complete.",
    "reference": "2 John 1:12"
  },
  {
    "verse": "But God will never forget the needy; the HOPE of the afflicted will never perish.",
    "reference": "Psalm 9:18"
  },
  {
    "verse": "But those who HOPE in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
    "reference": "Isaiah 40:31"
  },
  {
    "verse": "But as for me, I watch in HOPE for the Lord, I wait for God my Savior; my God will hear me.",
    "reference": "Micah 7:7"
  },
  {
    "verse": "In his name the nations will put their HOPE.",
    "reference": "Matthew 12:21"
  },
  {
    "verse": "For in this HOPE we were saved. But HOPE that is seen is no HOPE at all. Who HOPES for what they already have? But if we HOPE for what we do not yet have, we wait for it patiently.",
    "reference": "Romans 8:24-25"
  },
  {
    "verse": "For everything that was written in the past was written to teach us, so that through the endurance taught in the Scriptures and the encouragement they provide we might have HOPE.",
    "reference": "Romans 15:4"
  },
  {
    "verse": "[Love] always protects, always trusts, always HOPES, always perseveres.",
    "reference": "1 Corinthians 13:7"
  },
  {
    "verse": "Therefore, since we have such a HOPE, we are very bold.",
    "reference": "2 Corinthians 3:12"
  },
  {
    "verse": "We remember before our God and Father your work produced by faith, your labor prompted by love, and your endurance inspired by HOPE in our Lord Jesus Christ.",
    "reference": "1 Thessalonians 1:3"
  },
  {
    "verse": "For what is our HOPE, our joy, or the crown in which we will glory in the presence of our Lord Jesus when he comes? Is it not you?",
    "reference": "1 Thessalonians 2:19"
  },
  {
    "verse": "Since we belong to the day, let us be sober, putting on faith and love as a breastplate, and the HOPE of salvation as a helmet.",
    "reference": "1 Thessalonians 5:8"
  },
  {
    "verse": "We want each of you to show this same diligence to the very end, so that what you HOPE for may be fully realized.",
    "reference": "Hebrews 6:11"
  },
  {
    "verse": "In his great mercy he has given us new birth into a living HOPE through the resurrection of Jesus Christ from the dead.",
    "reference": "1 Peter 1:3"
  },
  {
    "verse": "Therefore, with minds that are alert and fully sober, set your HOPE on the grace to be brought to you when Jesus Christ is revealed at his coming.",
    "reference": "1 Peter 1:13"
  },
  {
    "verse": "Through him you believe in God, who raised him from the dead and glorified him, and so your faith and HOPE are in God.",
    "reference": "1 Peter 1:21"
  },
  {
    "verse": "All who have this HOPE in him purify themselves, just as he is pure.",
    "reference": "1 John 3:3"
  },
  {
    "verse": "I HOPE to see you soon, and we will talk face to face.",
    "reference": "3 John 1:14"
  },
  {
    "verse": "No one who HOPES in you will ever be put to shame, but shame will come on those who are treacherous without cause.",
    "reference": "Psalm 25:3"
  },
  {
    "verse": "But the eyes of the Lord are on those who fear him, on those whose HOPE is in his unfailing love.",
    "reference": "Psalm 33:18"
  },
  {
    "verse": "I will HOPE in your name, for your name is good.",
    "reference": "Psalm 52:9"
  },
  {
    "verse": "May integrity and uprightness protect me, because my HOPE, Lord, is in you.",
    "reference": "Psalm 25:21"
  },
  {
    "verse": "Why, my soul, are you downcast? Why so disturbed within me? Put your HOPE in God, for I will yet praise him, my Savior and my God.",
    "reference": "Psalm 42:11"
  },
  {
    "verse": "You answer us with awesome and righteous deeds, God our Savior, the HOPE of all the ends of the earth and of the farthest seas,",
    "reference": "Psalm 65:5"
  },
  {
    "verse": "Lord, the Lord Almighty, may those who HOPE in you not be disgraced because of me;",
    "reference": "Psalm 69:6"
  },
  {
    "verse": "As for me, I will always have HOPE; I will praise you more and more.",
    "reference": "Psalm 71:14"
  },
  {
    "verse": "Never take your word of truth from my mouth, for I have put my HOPE in your laws.",
    "reference": "Psalm 119:43"
  },
  {
    "verse": "Put your HOPE in the Lord, for with the Lord is unfailing love and with him is full redemption.",
    "reference": "Psalm 130:7"
  },
  {
    "verse": "Blessed are those whose help is the God of Jacob, whose HOPE is in the Lord their God.",
    "reference": "Psalm 146:5"
  },
  {
    "verse": "In his teaching the islands will put their HOPE.",
    "reference": "Isaiah 42:4"
  },
  {
    "verse": "Put your HOPE in the Lord both now and forevermore.",
    "reference": "Psalm 131:3"
  },
  {
    "verse": "I rise before dawn and cry for help; I have put my HOPE in your word.",
    "reference": "Psalm 119:147"
  },
  {
    "verse": "But now, Lord, what do I look for? My HOPE is in you.",
    "reference": "Psalm 39:7"
  }
]
;

// Monday, January 4, 2027. Integer UTC calendar days avoid daylight-saving drift.
const START = Date.UTC(2027, 0, 4);
const DAY = 86400000;
function calendarDay(d) {
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
}
function weekIndex(d) {
  return Math.max(0, Math.min(passages.length - 1,
    Math.floor((calendarDay(d) - START) / (7 * DAY))));
}
function localDate(index, offset = 0) {
  return new Date(2027, 0, 4 + index * 7 + offset);
}
function dateLabel(d) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return months[d.getMonth()] + " " + d.getDate();
}

const now = new Date();
const index = weekIndex(now);
const passage = passages[index];
const family = config.widgetFamily || "medium";
const small = family === "small";
const large = family === "large";
const widget = new ListWidget();
const gradient = new LinearGradient();
gradient.colors = [new Color("#18344E"), new Color("#325B78")];
gradient.locations = [0, 1];
gradient.startPoint = new Point(0, 0);
gradient.endPoint = new Point(1, 1);
widget.backgroundGradient = gradient;
widget.setPadding(small ? 11 : 14, small ? 11 : 16, 12, small ? 11 : 16);

function addText(value, font, color) {
  const t = widget.addText(value);
  t.font = font;
  t.textColor = new Color(color);
  t.centerAlignText();
  return t;
}
addText("A YEAR OF HOPE", Font.semiboldSystemFont(small ? 10 : 12), "#D8E8F4");
widget.addSpacer(3);
addText("WEEK " + (index + 1) + " OF 52" +
  (small ? "" : "  ·  " + dateLabel(localDate(index)) + "–" + dateLabel(localDate(index, 6))),
  Font.mediumSystemFont(small ? 9 : 10), "#B9D4E6");
widget.addSpacer();
const length = passage.verse.length;
const size = small ? (length > 130 ? 11 : length > 85 ? 13 : 15) :
  large ? (length > 135 ? 23 : 27) :
  (length > 145 ? 15 : length > 100 ? 17 : length > 65 ? 19 : 22);
const verse = addText(passage.verse, Font.italicSystemFont(size), "#FFFFFF");
verse.minimumScaleFactor = 0.65;
verse.lineLimit = small ? 7 : large ? 12 : 5;
widget.addSpacer(5);
addText(passage.reference, Font.semiboldSystemFont(small ? 10 : 13), "#F0D7A4");
widget.addSpacer();
// Request next Monday; iOS ultimately controls widget refresh timing.
const next = calendarDay(now) < START ? localDate(0) :
  index < passages.length - 1 ? localDate(index + 1) :
  new Date(now.getTime() + 24 * 60 * 60 * 1000);
widget.refreshAfterDate = next;
if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  await widget.presentMedium();
}
Script.complete();
