export type ServicePlan = {
  id: number;
  label: string;
  affected: string;
  movement: string;
  missions: string;
  image: string;
  mode: "Short turnback" | "Full suspension";
  hasShuttle?: boolean;
  noteAligned?: boolean;
};

export const servicePlans: ServicePlan[] = [
  {
    id: 1,
    label: "Station 3A1 Track 2 blockage",
    affected: "Line blockage from Station 3A1 Track 2.",
    movement:
      "Train service operates from Station 3A1 Track 1 via Switches 4 and 3 to Station 3K1, using both tracks beyond the crossover.",
    missions: "Mission 1537: 3A1 PF1 to 3K1.",
    image: "/diagrams/plan-01.png",
    mode: "Short turnback",
  },
  {
    id: 2,
    label: "Station 3A1 Track 1 blockage",
    affected: "Line blockage from Station 3A1 Track 1.",
    movement:
      "Short turnback from 3B2 to 3K1 via Switches 6 and 5. Shuttle service operates 3A1 to 3B1 on Track 2 and 3A2 to 3B2 on Track 1.",
    missions:
      "Mission 1544: 3B2 to 3K1. Temporary missions: 3A1 to 3B1 Track 2 and 3A2 to 3B2 Track 1.",
    image: "/diagrams/plan-02.png",
    mode: "Short turnback",
    hasShuttle: true,
    noteAligned: true,
  },
  {
    id: 3,
    label: "West end, Passage Post 1 or Points 1-4 failure",
    affected:
      "Line blockage from 3A1 to 3B1; West Depot F1 and F2, including the neutral area to 3N1 F1 and F2; and/or Passage Post 1 or Points 1, 2, 3 or 4 failure.",
    movement: "Short turnback from 3B2 to 3K1 via Points 06 and 05.",
    missions: "Mission 1544: 3B2 PF2 to 3K1.",
    image: "/diagrams/plan-03.png",
    mode: "Short turnback",
  },
  {
    id: 4,
    label: "Stations 3B2 and 3D3 blockage",
    affected:
      "Line blockage at Stations 3B2 and 3D3, both tracks, and/or Points 5 and 6 failure.",
    movement:
      "Short turnback from 3D1 via the pocket track to 3K1. Shuttle service operates from 3A1 to 3B1 on both tracks.",
    missions:
      "Mission 1533: 3A1 to 3B1. Mission 1554: 3D1 via the pocket track to 3K1. Temporary missions: 3A1 to 3B1, both platforms.",
    image: "/diagrams/plan-04.png",
    mode: "Short turnback",
    hasShuttle: true,
  },
  {
    id: 5,
    label: "Stations 3C2 and 3D3 blockage",
    affected: "Line blockage at Stations 3C2 and 3D3, both tracks.",
    movement:
      "Short turnback from 3A1 to 3B2 via Points 5 and 6, and from 3D1 via the pocket track to 3K1.",
    missions:
      "Mission 1533: 3A1 to 3B2. Mission 1554: 3D1 via the pocket track to 3K1.",
    image: "/diagrams/plan-05.png",
    mode: "Short turnback",
    noteAligned: true,
  },
  {
    id: 6,
    label: "Zone Controller 2 failure",
    affected: "Zone Controller 2 failure affecting Stations 3A1 to 3D3.",
    movement: "Short turnback from 3D1 via the pocket track to 3K1.",
    missions: "Mission 1554: 3D1 via the pocket track to 3K1.",
    image: "/diagrams/plan-06.png",
    mode: "Short turnback",
  },
  {
    id: 7,
    label: "Passage Post 2 or ODS1 failure",
    affected:
      "Passage Post 2 failure affecting the TPS from 3D1 to 3E3 and/or ODS1T1 or ODS1T2 failure.",
    movement:
      "Short turnback from 3A1 to 3B2 via Points 01, 02, 06 and 05, and from 3F1 PF2 to 3K1 via Points 14 and 15. Shuttle service operates 3E4 to 3E6 on Track 2 and 3E4 to 3F1 on Track 1.",
    missions:
      "Mission 1533: 3A1 to 3B2. Mission 1616: 3F1 PF2 to 3K1. Temporary missions: 3E4 to 3E6 PF2 and 3E4 to 3F1 PF1.",
    image: "/diagrams/plan-07.png",
    mode: "Short turnback",
    hasShuttle: true,
  },
  {
    id: 8,
    label: "Station 3D1 blockage",
    affected: "Line blockage at Station 3D1, both tracks.",
    movement:
      "Short turnback from 3A1 to 3B2 via Points 5 and 6, and from 3E3 PF2 via Points 12 and 13 to 3K1. Shuttle service operates 3D2 to 3E3 on Track 1 and 3D2 to 3E2 on Track 2.",
    missions:
      "Mission 1533: 3A1 to 3B2. Mission 1606: 3E3 PF2 to 3K1. Temporary missions: 3D2 PF1 to 3E3 PF1 and 3D2 PF2 to 3E2 PF2.",
    image: "/diagrams/plan-08.png",
    mode: "Short turnback",
    hasShuttle: true,
    noteAligned: true,
  },
  {
    id: 9,
    label: "Stations 3D2 to 3E1 blockage",
    affected: "Line blockage from Station 3D2 to Station 3E1, both tracks.",
    movement:
      "Short turnback from 3A1 to 3D1 via the pocket track, and from 3E2 via Points 10 and 11 to 3K1.",
    missions: "Mission 1541: 3A1 to 3D1. Mission 1594: 3E2 to 3K1.",
    image: "/diagrams/plan-09.png",
    mode: "Short turnback",
    noteAligned: true,
  },
  {
    id: 10,
    label: "Stations 3D2, 3E1 and 3E2 blockage",
    affected:
      "Line blockage at Stations 3D2, 3E1 and 3E2 on both tracks, plus Station 3E3 PF1.",
    movement:
      "Short turnback from 3A1 to 3D1 via the pocket track, and from 3E3 PF2 via Points 12 and 13 to 3K1.",
    missions: "Mission 1541: 3A1 to 3D1. Mission 1606: 3E3 to 3K1.",
    image: "/diagrams/plan-10.png",
    mode: "Short turnback",
  },
  {
    id: 11,
    label: "Station 3E3 blockage",
    affected: "Line blockage at Station 3E3, both tracks.",
    movement:
      "Short turnback from 3A1 to 3E2 PF1, and from 3F1 PF2 via Points 14 and 15 to 3K1. Shuttle service operates 3E4 to 3E6 on Track 2 and 3E4 to 3F1 on Track 1.",
    missions:
      "Mission 1559: 3A1 to 3E2 PF1. Mission 1616: 3F1 PF2 to 3K1. Temporary missions: 3E4 to 3E6 PF2 and 3E4 to 3F1 PF1.",
    image: "/diagrams/plan-11.png",
    mode: "Short turnback",
    hasShuttle: true,
  },
  {
    id: 12,
    label: "Zone Controller 3 failure",
    affected: "Zone Controller 3 failure affecting Stations 3D1 to 3E4.",
    movement:
      "Short turnback from 3A1 to 3B1 via 3B2 Points 06 and 05, and from 3F1 PF2 via Points 16 and 17 to 3K1. Shuttle service operates 3E5 to 3F1 on Track 1.",
    missions:
      "Mission 1533: 3A1 to 3B1. Mission 1616: 3F1 PF2 to 3K1. Temporary mission: 3E5 to 3F1 Track 1.",
    image: "/diagrams/plan-12.png",
    mode: "Short turnback",
    hasShuttle: true,
    noteAligned: true,
  },
  {
    id: 13,
    label: "Stations 3E4 to 3E6 blockage",
    affected: "Line blockage at Stations 3E4, 3E5 and 3E6, both tracks.",
    movement:
      "Short turnback from 3A1 to 3E3 via Points 13 and 12, and from 3F1 via Points 14 and 15 to 3K1.",
    missions: "Mission 1563: 3A1 to 3E3. Mission 1611: 3F1 to 3K1.",
    image: "/diagrams/plan-13.png",
    mode: "Short turnback",
  },
  {
    id: 14,
    label: "Passage Post 3 failure",
    affected: "Passage Post 3 failure affecting the TPS from 3E5 to 3N4.",
    movement:
      "Short turnback from 3A1 to 3E3 via Points 13 and 12, and from 3G1 via Points 18 and 23 to 3K1.",
    missions: "Mission 1563: 3A1 to 3E3. Mission 1585: 3G1 to 3K1.",
    image: "/diagrams/plan-14.png",
    mode: "Short turnback",
  },
  {
    id: 15,
    label: "ODS2 failure at Station 3F2",
    affected: "ODS2T1 and/or ODS2T2 failure at Station 3F2, both tracks.",
    movement:
      "Short turnback from 3A1 to 3F1 via Points 16 and 17, and from 3G1 via Points 18 and 23 to 3K1.",
    missions: "Mission 1567: 3A1 to 3F1. Mission 1585: 3G1 to 3K1.",
    image: "/diagrams/plan-15.png",
    mode: "Short turnback",
  },
  {
    id: 16,
    label: "Zone Controller 4 or ODS2 failure",
    affected:
      "Zone Controller 4 failure affecting Stations 3F2 to 3J1 and/or ODS2T1 or ODS2T2 failure affecting movement from 3F2 to 3G1, both tracks.",
    movement:
      "Short turnback from 3A1 to 3F1 via Points 16 and 17. Shuttle service operates 3J2 to 3K1 on Track 1.",
    missions: "Mission 1567: 3A1 to 3F1.",
    image: "/diagrams/plan-16.png",
    mode: "Short turnback",
    hasShuttle: true,
  },
  {
    id: 17,
    label: "ODS2 failure between 3F2 and 3G1",
    affected:
      "ODS2T1 or ODS2T2 failure affecting movement from 3F2 to 3G1, both tracks.",
    movement:
      "Short turnback from 3A1 to 3F1 via Points 16 and 17, and from 3J1 PF2 via Points 22 and 27 to 3K1 PF2 via Points 29 and 24. Shuttle service operates 3G2 to 3J1 on Track 1.",
    missions:
      "Mission 1567: 3A1 to 3F1. Mission 1619: 3J1 PF2 to 3K1 PF2. Temporary mission: 3G2 to 3J1 PF1.",
    image: "/diagrams/plan-17.png",
    mode: "Short turnback",
    hasShuttle: true,
  },
  {
    id: 18,
    label: "Stations 3E4 and 3F2 plus Central Stabling blockage",
    affected:
      "Line blockage at Stations 3E4 and 3F2 on both tracks, including the Central Stabling tracks.",
    movement:
      "Short turnback from 3A1 to 3E3 via Points 12 and 13, and from 3G1 via Points 18 and 23 to 3K1.",
    missions:
      "Mission 1563: 3A1 to 3E3 on both tracks. Mission 1585: 3G1 to 3K1.",
    image: "/diagrams/plan-18.png",
    mode: "Short turnback",
  },
  {
    id: 19,
    label: "ODS3 and ODS4 failure at 3H1 and 3J1",
    affected: "ODS3T1, ODS3T2, ODS4T1 and/or ODS4T2 failure in 3H1 and 3J1.",
    movement: "Short turnback from 3A1 to 3G1 PF2 via Points 18 and 22.",
    missions: "Mission 1569: 3A1 to 3G1 PF2.",
    image: "/diagrams/plan-19.png",
    mode: "Short turnback",
  },
  {
    id: 20,
    label: "Station 3J1, Passage Post 4 or ODS5 failure",
    affected:
      "Line blockage at Station 3J1 Track 2; and/or Passage Post 4 failure affecting the TPS from 3N5 to East Depot; and/or ODS5T1 or ODS5T2 failure.",
    movement: "Short turnback from 3A1 to 3J1 via Points 25 and 20.",
    missions: "Mission 1572: 3A1 to 3J1.",
    image: "/diagrams/plan-20.png",
    mode: "Short turnback",
  },
  {
    id: 21,
    label: "Station 3J2, Station 3K1 or ODS6/7 failure",
    affected:
      "Line blockage at Station 3J2; ODS6T1, ODS6T2, ODS7T1 and/or ODS7T2 failure; and/or line blockage at Station 3K1, both tracks.",
    movement: "Short turnback from 3A1 to 3J1 via Points 22 and 27.",
    missions: "Mission 1573: 3A1 to 3J1.",
    image: "/diagrams/plan-21.png",
    mode: "Short turnback",
  },
  {
    id: 22,
    label: "Points 31 or 26 failure at Station 3K1",
    affected: "Point 31 and/or Point 26 failure at Station 3K1.",
    movement: "Short turnback from 3A1 to 3K1 PF2 via Points 29 and 24.",
    missions: "Mission 1536: 3A1 to 3K1 PF2.",
    image: "/diagrams/plan-22.png",
    mode: "Short turnback",
    noteAligned: true,
  },
  {
    id: 23,
    label: "Entire Line 3 signaling failure",
    affected:
      "Entire Line 3 blockage due to signaling system failure: WSP IXL or CBTC wayside failure.",
    movement:
      "Suspend train service, move trains to the nearest platform and detrain passengers. Short turnback and shuttle service are not applicable. If automatic running is not possible, arrange full alternative bus service between 3A1 and 3K1 in both directions.",
    missions: "Mission: not applicable.",
    image: "/diagrams/plan-23.png",
    mode: "Full suspension",
  },
];
