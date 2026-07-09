import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type {
  MonitoringCheckBodyDto,
  MonitoringCheckResponseDto,
  MonitoringCheckResultDto,
  MonitoringQueueStatsDto,
  MonitoringQueueStatsResponseDto,
  MonitoringScheduleDto,
  MonitoringScheduleResponseDto,
} from "./types";

export async function getMonitoringSchedule(domainId: number): Promise<MonitoringScheduleDto> {
  const { data } = await http.get<MonitoringScheduleResponseDto>(
    `/api/v1/monitoring/domains/${domainId}/schedule`,
  );
  return assertSuccess(data);
}

export async function postMonitoringCheck(
  body: MonitoringCheckBodyDto,
): Promise<MonitoringCheckResultDto> {
  const { data } = await http.post<MonitoringCheckResponseDto>("/api/v1/monitoring/check", body);
  return assertSuccess(data);
}

export async function getMonitoringQueueStats(): Promise<MonitoringQueueStatsDto> {
  const { data } = await http.get<MonitoringQueueStatsResponseDto>(
    "/api/v1/monitoring/queue-stats",
  );
  return assertSuccess(data);
}
