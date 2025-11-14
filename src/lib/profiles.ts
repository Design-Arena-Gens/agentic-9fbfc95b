export type Profile = {
  id: string;
  name: string;
  age: number;
  location: string;
  bio: string;
  photos: string[];
  likesYou: boolean; // for demo: determines mutual match when you like them
};

export const PROFILES: Profile[] = [
  {
    id: "p1",
    name: "Ava",
    age: 26,
    location: "San Francisco, CA",
    bio: "Coffee nerd ? ? Climber ????? ? Building side projects",
    photos: [
      "https://i.pravatar.cc/600?img=47",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    ],
    likesYou: true,
  },
  {
    id: "p2",
    name: "Liam",
    age: 29,
    location: "New York, NY",
    bio: "Runner ? Vinyl collector ? Pasta enthusiast",
    photos: [
      "https://i.pravatar.cc/600?img=12",
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    ],
    likesYou: false,
  },
  {
    id: "p3",
    name: "Maya",
    age: 25,
    location: "Austin, TX",
    bio: "Live music, dogs, and breakfast tacos ??",
    photos: [
      "https://i.pravatar.cc/600?img=32",
      "https://images.unsplash.com/photo-1520975922284-8b456906c813",
    ],
    likesYou: true,
  },
  {
    id: "p4",
    name: "Noah",
    age: 31,
    location: "Seattle, WA",
    bio: "Hiker ? Amateur photographer ? Latte art beginner",
    photos: [
      "https://i.pravatar.cc/600?img=19",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    ],
    likesYou: true,
  },
  {
    id: "p5",
    name: "Zoe",
    age: 27,
    location: "Chicago, IL",
    bio: "Board games ? Boba ? Bouldering",
    photos: [
      "https://i.pravatar.cc/600?img=5",
      "https://images.unsplash.com/photo-1500048993953-d23a436266cf",
    ],
    likesYou: false,
  },
  {
    id: "p6",
    name: "Ethan",
    age: 28,
    location: "Denver, CO",
    bio: "Ski bum turned data nerd ??",
    photos: [
      "https://i.pravatar.cc/600?img=1",
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce",
    ],
    likesYou: true,
  },
  {
    id: "p7",
    name: "Sofia",
    age: 24,
    location: "Los Angeles, CA",
    bio: "Yoga ? Plant mom ? Trying new cafes",
    photos: [
      "https://i.pravatar.cc/600?img=15",
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8",
    ],
    likesYou: true,
  },
  {
    id: "p8",
    name: "Jacob",
    age: 30,
    location: "Portland, OR",
    bio: "Cyclist ? Craft beer ? Weekend trips",
    photos: [
      "https://i.pravatar.cc/600?img=68",
      "https://images.unsplash.com/photo-1482961674540-0b0e8363a005",
    ],
    likesYou: false,
  },
  {
    id: "p9",
    name: "Isabella",
    age: 26,
    location: "Boston, MA",
    bio: "Museums, podcasts, long walks",
    photos: [
      "https://i.pravatar.cc/600?img=29",
      "https://images.unsplash.com/photo-1513379733131-47fc74b45fc7",
    ],
    likesYou: true,
  },
  {
    id: "p10",
    name: "William",
    age: 27,
    location: "San Diego, CA",
    bio: "Surf, code, repeat ?????",
    photos: [
      "https://i.pravatar.cc/600?img=70",
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    ],
    likesYou: true,
  },
  {
    id: "p11",
    name: "Chloe",
    age: 23,
    location: "Philadelphia, PA",
    bio: "Thrift shopping and film photography",
    photos: [
      "https://i.pravatar.cc/600?img=48",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f",
    ],
    likesYou: false,
  },
  {
    id: "p12",
    name: "James",
    age: 32,
    location: "Miami, FL",
    bio: "Salsa nights and street food",
    photos: [
      "https://i.pravatar.cc/600?img=3",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    ],
    likesYou: true,
  },
];

export function isMatchAfterLike(profileId: string): boolean {
  const profile = PROFILES.find((p) => p.id === profileId);
  return Boolean(profile?.likesYou);
}
