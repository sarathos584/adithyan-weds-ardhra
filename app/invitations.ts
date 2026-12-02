export const bride = "ആർദ്ര";
export const groom = "ആദിത്യൻ";
export const couple = `${bride} & ${groom}`;

export const ceremony = {
  date: "2026-12-27",
  startsAt: "2026-12-27T10:00:00+05:30",
  dateLabel: "2026 ഡിസംബർ 27, ഞായറാഴ്ച",
  malayalamDate: "1202 ധനു 12",
  timeLabel: "രാവിലെ 10.00-നും 11.00-നും മധ്യേ",
  title: "വിവാഹ മുഹൂർത്തം",
};

const brideHome = {
  name: "വധുഗൃഹം",
  address: "തേറച്ചാലിൽ, പറമ്പിന്റെമുകൾ, കാരലാപൊയിൽ",
  url: "https://maps.google.com/?q=11.437366,75.788528",
};

const auditorium = {
  name: "റോയൽ അവന്യൂ ഓഡിറ്റോറിയം",
  address: "കൂട്ടാലിട",
  url: "https://maps.app.goo.gl/UyfAskvRrt7YSK3bA?g_st=iwb",
};

const people = {
  bride: { name: bride, parents: "പരേതനായ പ്രകാശൻ എൻ. സി.യുടെയും സജിതയുടെയും മകൾ" },
  groom: { name: groom, parents: "പി. കെ. ഗോപാലൻകുട്ടിയുടെയും ലീനയുടെയും മകൻ" },
};

type Venue = typeof brideHome;

type WeddingEvent = {
  title: string;
  date: string;
  startsAt: string;
  dateLabel: string;
  timeLabel: string;
  note?: string;
  venue?: Venue;
};

type Person = { name: string; parents: string };

type Invitation = {
  label: string;
  names: readonly [Person, Person];
  message: string;
  hosts: string;
  phones: readonly string[];
  wedding: WeddingEvent & { venue: Venue };
  reception: WeddingEvent;
};

export const invitations = {
  bride: {
    label: "വധുവിന്റെ ക്ഷണം",
    names: [people.bride, people.groom],
    message: "ആർദ്രയുടെയും ആദിത്യന്റെയും വിവാഹം മംഗളമാക്കിത്തരുവാൻ താങ്കളെയും കുടുംബത്തെയും സ്നേഹപൂർവം ക്ഷണിക്കുന്നു. വിവാഹദിവസം രാവിലെ 9 മണിക്ക് മുമ്പായി ഞങ്ങളുടെ വീട്ടിൽ എത്തിച്ചേരുമല്ലോ.",
    hosts: "സജിത പ്രകാശൻ, തേറച്ചാലിൽ",
    phones: ["9946815230"],
    wedding: { ...ceremony, note: "രാവിലെ 9 മണിക്ക് മുമ്പായി എത്തിച്ചേരുക.", venue: brideHome },
    reception: {
      title: "സുഹൃത് സൽക്കാരം",
      date: "2026-12-26",
      startsAt: "2026-12-26T16:00:00+05:30",
      dateLabel: "2026 ഡിസംബർ 26, ശനിയാഴ്ച",
      timeLabel: "വൈകുന്നേരം 4 മണിക്ക് ശേഷം",
    },
  },
  groom: {
    label: "വരന്റെ ക്ഷണം",
    names: [people.groom, people.bride],
    message: "ഞങ്ങളുടെ മകൻ ആദിത്യന്റെയും ആർദ്രയുടെയും വിവാഹത്തോടനുബന്ധിച്ച് അന്നേദിവസം വൈകുന്നേരം 4 മണിക്ക് ശേഷം കൂട്ടാലിട റോയൽ അവന്യൂ ഓഡിറ്റോറിയത്തിൽ ഒരുക്കുന്ന സ്നേഹവിരുന്നിൽ പങ്കെടുക്കുവാൻ താങ്കളെയും കുടുംബത്തെയും സ്നേഹപൂർവം ക്ഷണിക്കുന്നു.",
    hosts: "പി. കെ. ഗോപാലൻകുട്ടി കോളിക്കടവ്, ലീന",
    phones: ["8606392009", "9961188507"],
    wedding: { ...ceremony, venue: brideHome },
    reception: {
      title: "സ്നേഹവിരുന്ന്",
      date: ceremony.date,
      startsAt: "2026-12-27T16:00:00+05:30",
      dateLabel: ceremony.dateLabel,
      timeLabel: "വൈകുന്നേരം 4 മണിക്ക് ശേഷം",
      venue: auditorium,
    },
  },
} satisfies Record<string, Invitation>;

export type Side = keyof typeof invitations;
export type { Invitation, Venue, WeddingEvent };

export const sides: readonly Side[] = ["bride", "groom"];

export function isSide(side: string): side is Side {
  return Object.hasOwn(invitations, side);
}
