import type { Metadata } from "next";
import RoomDetailPage from "@/components/rooms/RoomDetailPage";
import { getRoom, getRoomMetadata } from "@/data/rooms";

const room = getRoom("family-room");

export const metadata: Metadata = getRoomMetadata(room);

export default function FamilyRoomPage() {
  return <RoomDetailPage room={room} />;
}
