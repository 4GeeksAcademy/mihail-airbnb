import { RoomDetailView } from "@/components/views/RoomDetailView";

type RoomPageProps = {
  params: Promise<{ id: string }>;
};

export default async function RoomPage({ params }: RoomPageProps) {
  const { id } = await params;
  return <RoomDetailView roomId={id} />;
}
