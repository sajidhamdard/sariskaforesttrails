import type { Metadata } from "next";
import RoomDetailPage from "@/components/rooms/RoomDetailPage";
import { getRoom, getRoomMetadata } from "@/data/rooms";

const room = getRoom("suite-room");

export const metadata: Metadata = getRoomMetadata(room);

export default function SuiteRoomPage() {
  return <RoomDetailPage room={room} />;
}
