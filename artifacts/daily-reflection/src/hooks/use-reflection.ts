import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { storage, type DailyRecord, type RecurringSchedule } from "@/lib/storage";

export function useDailyRecord(date: string) {
  return useQuery({
    queryKey: ["dailyRecord", date],
    queryFn: () => storage.getRecord(date),
  });
}

export function useSaveRecord() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (record: DailyRecord) => storage.saveRecord(record),
    onSuccess: (data) => {
      queryClient.setQueryData(["dailyRecord", data.date], data);
      queryClient.invalidateQueries({ queryKey: ["monthRecords"] });
    },
  });
}

export function useRecurringSchedules() {
  return useQuery({
    queryKey: ["recurringSchedules"],
    queryFn: () => storage.getSchedules(),
  });
}

export function useMonthRecords(yearMonth: string) {
  return useQuery({
    queryKey: ["monthRecords", yearMonth],
    queryFn: () => storage.getMonthRecords(yearMonth),
  });
}
