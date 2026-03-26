import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalBlob, type Photo, UserRole } from "../backend";
import type {
  ChurchInfo,
  EventItem,
  HeroContent,
  SermonItem,
  ServiceTimeItem,
} from "../contentTypes";
import { useActor } from "./useActor";

export type { ChurchInfo, EventItem, HeroContent, SermonItem, ServiceTimeItem };

export function useGetAllPhotos() {
  const { actor, isFetching } = useActor();
  return useQuery<Photo[]>({
    queryKey: ["photos"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPhotos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetMyRole() {
  const { actor, isFetching } = useActor();
  return useQuery<UserRole>({
    queryKey: ["myRole"],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      return actor.getMyRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPhoto() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      bytes,
    }: { title: string; bytes: Uint8Array<ArrayBuffer> }) => {
      if (!actor) throw new Error("Not connected");
      const blob = ExternalBlob.fromBytes(bytes);
      return actor.addPhoto(title, blob);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["photos"] });
    },
  });
}

export function useDeletePhoto() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (photoId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deletePhoto(photoId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["photos"] });
    },
  });
}

// Hero
export function useGetHeroContent() {
  const { actor, isFetching } = useActor();
  return useQuery<HeroContent>({
    queryKey: ["heroContent"],
    queryFn: async () => {
      if (!actor)
        return {
          churchName: "Assumptionkashipur Church",
          subtitle: "Welcome Home",
          welcomeText:
            "A place of faith, community, and love \u2014 where everyone belongs.",
          primaryButton: "Join Us this Sunday",
          secondaryButton: "Watch Sermons",
        };
      return (actor as any).getHeroContent();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateHeroContent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content: HeroContent) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).updateHeroContent(content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["heroContent"] });
    },
  });
}

// Service Times
export function useGetAllServiceTimes() {
  const { actor, isFetching } = useActor();
  return useQuery<ServiceTimeItem[]>({
    queryKey: ["serviceTimes"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as any).getAllServiceTimes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddServiceTime() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: {
      day: string;
      time: string;
      serviceName: string;
      icon: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).addServiceTime(
        item.day,
        item.time,
        item.serviceName,
        item.icon,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["serviceTimes"] });
    },
  });
}

export function useUpdateServiceTime() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: ServiceTimeItem) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).updateServiceTime(item);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["serviceTimes"] });
    },
  });
}

export function useDeleteServiceTime() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).deleteServiceTime(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["serviceTimes"] });
    },
  });
}

// Events
export function useGetAllEvents() {
  const { actor, isFetching } = useActor();
  return useQuery<EventItem[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as any).getAllEvents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: {
      month: string;
      day: string;
      title: string;
      timeDesc: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).addEvent(
        item.month,
        item.day,
        item.title,
        item.timeDesc,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useUpdateEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: EventItem) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).updateEvent(item);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useDeleteEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).deleteEvent(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

// Sermons
export function useGetAllSermons() {
  const { actor, isFetching } = useActor();
  return useQuery<SermonItem[]>({
    queryKey: ["sermons"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as any).getAllSermons();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddSermon() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: {
      title: string;
      pastor: string;
      series: string;
      date: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).addSermon(
        item.title,
        item.pastor,
        item.series,
        item.date,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sermons"] });
    },
  });
}

export function useUpdateSermon() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (item: SermonItem) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).updateSermon(item);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sermons"] });
    },
  });
}

export function useDeleteSermon() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).deleteSermon(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sermons"] });
    },
  });
}

// Church Info
export function useGetChurchInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<ChurchInfo>({
    queryKey: ["churchInfo"],
    queryFn: async () => {
      if (!actor)
        return {
          addressLine1: "248 Maple Grove Avenue",
          addressLine2: "Springfield, IL 62701",
          phone: "(217) 555-0182",
          email: "hello@assumptionkashipur.church",
          aboutText:
            "For over 40 years, Assumptionkashipur Church has been a beacon of hope in our city. We believe in the transforming power of God\u2019s grace \u2014 welcoming people of every background into a vibrant, loving family of faith.",
        };
      return (actor as any).getChurchInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateChurchInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (info: ChurchInfo) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).updateChurchInfo(info);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["churchInfo"] });
    },
  });
}
