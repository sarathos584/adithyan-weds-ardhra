export const bride = "Ardhra";
export const groom = "Adithyan";
export const couple = `${bride} & ${groom}`;
export const weddingLocality = "Karalapoyil";

export const ceremony = {
  date: "2026-12-27",
  startsAt: "2026-12-27T10:00:00+05:30",
  dateLabel: "Sunday, 27 December 2026",
  malayalamDate: "12 Dhanu 1202",
  timeLabel: "10:00–11:00 am",
  title: "Wedding Ceremony",
};

const brideHome = {
  name: "Bride’s Home",
  address: `Nherachalil, Parambinte Mukal, ${weddingLocality}`,
  url: "https://maps.google.com/?q=11.437366,75.788528",
};

const auditorium = {
  name: "Royal Avenue Auditorium",
  address: "Koottalida",
  url: "https://maps.app.goo.gl/UyfAskvRrt7YSK3bA?g_st=iwb",
};

const people = {
  bride: { name: bride, parents: "is the daughter of Prakashan N. C. (late) and Sajitha" },
  groom: { name: groom, parents: "is the son of P. K. Gopalankutty and Leena" },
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
    label: "Bride’s Invitation",
    names: [people.bride, people.groom],
    message: "You and your family are warmly invited to the wedding of Ardhra and Adithyan. Please join us at our home before 9:00 am on the wedding day.",
    hosts: "Sajitha Prakashan, Nherachalil",
    phones: ["9946815230"],
    wedding: { ...ceremony, note: "Please arrive before 9:00 am.", venue: brideHome },
    reception: {
      title: "Gathering with Friends",
      date: "2026-12-26",
      startsAt: "2026-12-26T16:00:00+05:30",
      dateLabel: "Saturday, 26 December 2026",
      timeLabel: "From 4:00 pm",
    },
  },
  groom: {
    label: "Groom’s Invitation",
    names: [people.groom, people.bride],
    message: "You and your family are warmly invited to a reception celebrating the wedding of our son Adithyan and Ardhra. Please join us at Royal Avenue Auditorium, Koottalida, from 4:00 pm on the wedding day.",
    hosts: "P. K. Gopalankutty Kollikkadavu and Leena",
    phones: ["8606392009", "9961188507"],
    wedding: { ...ceremony, venue: brideHome },
    reception: {
      title: "Wedding Reception",
      date: ceremony.date,
      startsAt: "2026-12-27T16:00:00+05:30",
      dateLabel: ceremony.dateLabel,
      timeLabel: "From 4:00 pm",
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
