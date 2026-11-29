import { type SourceCategoryType, decodeSourceCategoryType,  type PageInfoType, decodePageInfoType  } from './Common';
import { isJSON, decodeString, _decodeString , decodeNumber, _decodeNumber , decodeArray, _decodeArray , decodeBoolean, _decodeBoolean  } from 'type-decoder';

/**
 * @type { ScanTriggerType }
 */
export type ScanTriggerType =
  | 'scheduled'
  | 'manual'
  | 'retry'
;

export function decodeScanTriggerType(rawInput: unknown): ScanTriggerType | null {
  switch (rawInput) {
    case 'scheduled':
    case 'manual':
    case 'retry':
     return rawInput;
  }
  return null;
}


/**
 * @type { ScanFilterType }
 */
export type ScanFilterType =
  | 'all'
  | 'scheduled'
  | 'manual'
  | 'problems'
  | 'running'
;

export function decodeScanFilterType(rawInput: unknown): ScanFilterType | null {
  switch (rawInput) {
    case 'all':
    case 'scheduled':
    case 'manual':
    case 'problems':
    case 'running':
     return rawInput;
  }
  return null;
}


/**
 * @type { ScanListQueryType }
 */
export type ScanListQueryType = {
  /**
   * @type { ScanFilterType }
   * @memberof ScanListQueryType
  */
  filter: ScanFilterType;
  /**
   * @description Scans started at or after this time
   * @type { string }
   * @memberof ScanListQueryType
  */
  from: string | null;
    /**
   * @description Scans started before this time (exclusive)
   * @type { string }
   * @memberof ScanListQueryType
  */
  to: string | null;
    /**
   * @type { string }
   * @memberof ScanListQueryType
  */
  cursor: string | null;
    /**
   * @type { number }
   * @memberof ScanListQueryType
  */
  limit: number | null;
  };

export function decodeScanListQueryType(rawInput: unknown): ScanListQueryType | null {
  if (isJSON(rawInput)) {
    const decodedFilter = decodeScanFilterType(rawInput['filter']);
    const decodedFrom = decodeString(rawInput['from']);
    const decodedTo = decodeString(rawInput['to']);
    const decodedCursor = decodeString(rawInput['cursor']);
    const decodedLimit = decodeNumber(rawInput['limit']);

    if (
      decodedFilter === null
    ) {
      return null;
    }

    return {
      filter: decodedFilter,
      from: decodedFrom,
      to: decodedTo,
      cursor: decodedCursor,
      limit: decodedLimit
    };
  }
  return null;
}


/**
 * @type { ScanStatusType }
 */
export type ScanStatusType =
  | 'queued'
  | 'running'
  | 'succeeded'
  | 'incomplete'
  | 'failed'
;

export function decodeScanStatusType(rawInput: unknown): ScanStatusType | null {
  switch (rawInput) {
    case 'queued':
    case 'running':
    case 'succeeded':
    case 'incomplete':
    case 'failed':
     return rawInput;
  }
  return null;
}


/**
 * @type { ScanSourceStatusType }
 */
export type ScanSourceStatusType =
  | 'queued'
  | 'running'
  | 'new-items'
  | 'nothing-new'
  | 'failed'
;

export function decodeScanSourceStatusType(rawInput: unknown): ScanSourceStatusType | null {
  switch (rawInput) {
    case 'queued':
    case 'running':
    case 'new-items':
    case 'nothing-new':
    case 'failed':
     return rawInput;
  }
  return null;
}


/**
 * @type { ScanStepNameType }
 */
export type ScanStepNameType =
  | 'fetch'
  | 'discover'
  | 'extract'
  | 'capture'
;

export function decodeScanStepNameType(rawInput: unknown): ScanStepNameType | null {
  switch (rawInput) {
    case 'fetch':
    case 'discover':
    case 'extract':
    case 'capture':
     return rawInput;
  }
  return null;
}


/**
 * @type { ScanStepStatusType }
 */
export type ScanStepStatusType =
  | 'waiting'
  | 'running'
  | 'done'
  | 'failed'
;

export function decodeScanStepStatusType(rawInput: unknown): ScanStepStatusType | null {
  switch (rawInput) {
    case 'waiting':
    case 'running':
    case 'done':
    case 'failed':
     return rawInput;
  }
  return null;
}


/**
 * @type { ScanSourceType }
 */
export type ScanSourceType = {
  /**
   * @type { string }
   * @memberof ScanSourceType
  */
  id: string;
  /**
   * @type { string }
   * @memberof ScanSourceType
  */
  name: string;
  /**
   * @type { SourceCategoryType }
   * @memberof ScanSourceType
  */
  category: SourceCategoryType;
};

export function decodeScanSourceType(rawInput: unknown): ScanSourceType | null {
  if (isJSON(rawInput)) {
    const decodedId = decodeString(rawInput['id']);
    const decodedName = decodeString(rawInput['name']);
    const decodedCategory = decodeSourceCategoryType(rawInput['category']);

    if (
      decodedId === null ||
      decodedName === null ||
      decodedCategory === null
    ) {
      return null;
    }

    return {
      id: decodedId,
      name: decodedName,
      category: decodedCategory
    };
  }
  return null;
}


/**
 * @type { ScanErrorType }
 */
export type ScanErrorType = {
  /**
   * @type { string }
   * @memberof ScanErrorType
  */
  message: string;
  /**
   * @type { number }
   * @memberof ScanErrorType
  */
  httpStatus: number | null;
    /**
   * @type { number }
   * @memberof ScanErrorType
  */
  attempts: number | null;
    /**
   * @type { string }
   * @memberof ScanErrorType
  */
  nextAttemptAt: string | null;
  };

export function decodeScanErrorType(rawInput: unknown): ScanErrorType | null {
  if (isJSON(rawInput)) {
    const decodedMessage = decodeString(rawInput['message']);
    const decodedHttpStatus = decodeNumber(rawInput['httpStatus']);
    const decodedAttempts = decodeNumber(rawInput['attempts']);
    const decodedNextAttemptAt = decodeString(rawInput['nextAttemptAt']);

    if (
      decodedMessage === null
    ) {
      return null;
    }

    return {
      message: decodedMessage,
      httpStatus: decodedHttpStatus,
      attempts: decodedAttempts,
      nextAttemptAt: decodedNextAttemptAt
    };
  }
  return null;
}


/**
 * @type { ScanType }
 */
export type ScanType = {
  /**
   * @type { string }
   * @memberof ScanType
  */
  id: string;
  /**
   * @type { ScanTriggerType }
   * @memberof ScanType
  */
  trigger: ScanTriggerType;
  /**
   * @type { ScanStatusType }
   * @memberof ScanType
  */
  status: ScanStatusType;
  /**
   * @type { string }
   * @memberof ScanType
  */
  scheduleId: string | null;
    /**
   * @type { string }
   * @memberof ScanType
  */
  scheduleName: string | null;
    /**
   * @type { string }
   * @memberof ScanType
  */
  startedBy: string | null;
    /**
   * @type { string }
   * @memberof ScanType
  */
  startedAt: string;
  /**
   * @type { string }
   * @memberof ScanType
  */
  finishedAt: string | null;
    /**
   * @type { number }
   * @memberof ScanType
  */
  durationMs: number | null;
    /**
   * @type { number }
   * @memberof ScanType
  */
  sourceCount: number;
  /**
   * @type { number }
   * @memberof ScanType
  */
  newItemCount: number;
  /**
   * @type { number }
   * @memberof ScanType
  */
  skippedCount: number;
  /**
   * @type { number }
   * @memberof ScanType
  */
  failedCount: number;
};

export function decodeScanType(rawInput: unknown): ScanType | null {
  if (isJSON(rawInput)) {
    const decodedId = decodeString(rawInput['id']);
    const decodedTrigger = decodeScanTriggerType(rawInput['trigger']);
    const decodedStatus = decodeScanStatusType(rawInput['status']);
    const decodedScheduleId = decodeString(rawInput['scheduleId']);
    const decodedScheduleName = decodeString(rawInput['scheduleName']);
    const decodedStartedBy = decodeString(rawInput['startedBy']);
    const decodedStartedAt = decodeString(rawInput['startedAt']);
    const decodedFinishedAt = decodeString(rawInput['finishedAt']);
    const decodedDurationMs = decodeNumber(rawInput['durationMs']);
    const decodedSourceCount = decodeNumber(rawInput['sourceCount']);
    const decodedNewItemCount = decodeNumber(rawInput['newItemCount']);
    const decodedSkippedCount = decodeNumber(rawInput['skippedCount']);
    const decodedFailedCount = decodeNumber(rawInput['failedCount']);

    if (
      decodedId === null ||
      decodedTrigger === null ||
      decodedStatus === null ||
      decodedStartedAt === null ||
      decodedSourceCount === null ||
      decodedNewItemCount === null ||
      decodedSkippedCount === null ||
      decodedFailedCount === null
    ) {
      return null;
    }

    return {
      id: decodedId,
      trigger: decodedTrigger,
      status: decodedStatus,
      scheduleId: decodedScheduleId,
      scheduleName: decodedScheduleName,
      startedBy: decodedStartedBy,
      startedAt: decodedStartedAt,
      finishedAt: decodedFinishedAt,
      durationMs: decodedDurationMs,
      sourceCount: decodedSourceCount,
      newItemCount: decodedNewItemCount,
      skippedCount: decodedSkippedCount,
      failedCount: decodedFailedCount
    };
  }
  return null;
}


/**
 * @type { ScanCountsType }
 */
export type ScanCountsType = {
  /**
   * @type { number }
   * @memberof ScanCountsType
  */
  all: number;
  /**
   * @type { number }
   * @memberof ScanCountsType
  */
  scheduled: number;
  /**
   * @type { number }
   * @memberof ScanCountsType
  */
  manual: number;
  /**
   * @type { number }
   * @memberof ScanCountsType
  */
  withProblems: number;
  /**
   * @type { number }
   * @memberof ScanCountsType
  */
  running: number;
};

export function decodeScanCountsType(rawInput: unknown): ScanCountsType | null {
  if (isJSON(rawInput)) {
    const decodedAll = decodeNumber(rawInput['all']);
    const decodedScheduled = decodeNumber(rawInput['scheduled']);
    const decodedManual = decodeNumber(rawInput['manual']);
    const decodedWithProblems = decodeNumber(rawInput['withProblems']);
    const decodedRunning = decodeNumber(rawInput['running']);

    if (
      decodedAll === null ||
      decodedScheduled === null ||
      decodedManual === null ||
      decodedWithProblems === null ||
      decodedRunning === null
    ) {
      return null;
    }

    return {
      all: decodedAll,
      scheduled: decodedScheduled,
      manual: decodedManual,
      withProblems: decodedWithProblems,
      running: decodedRunning
    };
  }
  return null;
}


/**
 * @type { ScanListResponseType }
 */
export type ScanListResponseType = {
  /**
   * @type { ScanType[] }
   * @memberof ScanListResponseType
  */
  items: ScanType[];
  /**
   * @type { ScanCountsType }
   * @memberof ScanListResponseType
  */
  counts: ScanCountsType;
  /**
   * @type { PageInfoType }
   * @memberof ScanListResponseType
  */
  page: PageInfoType;
};

export function decodeScanListResponseType(rawInput: unknown): ScanListResponseType | null {
  if (isJSON(rawInput)) {
    const decodedItems = decodeArray(rawInput['items'],decodeScanType);
    const decodedCounts = decodeScanCountsType(rawInput['counts']);
    const decodedPage = decodePageInfoType(rawInput['page']);

    if (
      decodedItems === null ||
      decodedCounts === null ||
      decodedPage === null
    ) {
      return null;
    }

    return {
      items: decodedItems,
      counts: decodedCounts,
      page: decodedPage
    };
  }
  return null;
}


/**
 * @type { ScanSourceRunType }
 */
export type ScanSourceRunType = {
  /**
   * @type { ScanSourceType }
   * @memberof ScanSourceRunType
  */
  source: ScanSourceType;
  /**
   * @type { ScanSourceStatusType }
   * @memberof ScanSourceRunType
  */
  status: ScanSourceStatusType;
  /**
   * @type { number }
   * @memberof ScanSourceRunType
  */
  newItemCount: number;
  /**
   * @type { string }
   * @memberof ScanSourceRunType
  */
  startedAt: string | null;
    /**
   * @type { string }
   * @memberof ScanSourceRunType
  */
  finishedAt: string | null;
    /**
   * @type { ScanErrorType }
   * @memberof ScanSourceRunType
  */
  error: ScanErrorType | null;
  };

export function decodeScanSourceRunType(rawInput: unknown): ScanSourceRunType | null {
  if (isJSON(rawInput)) {
    const decodedSource = decodeScanSourceType(rawInput['source']);
    const decodedStatus = decodeScanSourceStatusType(rawInput['status']);
    const decodedNewItemCount = decodeNumber(rawInput['newItemCount']);
    const decodedStartedAt = decodeString(rawInput['startedAt']);
    const decodedFinishedAt = decodeString(rawInput['finishedAt']);
    const decodedError = decodeScanErrorType(rawInput['error']);

    if (
      decodedSource === null ||
      decodedStatus === null ||
      decodedNewItemCount === null
    ) {
      return null;
    }

    return {
      source: decodedSource,
      status: decodedStatus,
      newItemCount: decodedNewItemCount,
      startedAt: decodedStartedAt,
      finishedAt: decodedFinishedAt,
      error: decodedError
    };
  }
  return null;
}


/**
 * @type { ScanCategoryCountType }
 */
export type ScanCategoryCountType = {
  /**
   * @type { SourceCategoryType }
   * @memberof ScanCategoryCountType
  */
  category: SourceCategoryType;
  /**
   * @type { number }
   * @memberof ScanCategoryCountType
  */
  sourceCount: number;
  /**
   * @type { number }
   * @memberof ScanCategoryCountType
  */
  newItemCount: number;
};

export function decodeScanCategoryCountType(rawInput: unknown): ScanCategoryCountType | null {
  if (isJSON(rawInput)) {
    const decodedCategory = decodeSourceCategoryType(rawInput['category']);
    const decodedSourceCount = decodeNumber(rawInput['sourceCount']);
    const decodedNewItemCount = decodeNumber(rawInput['newItemCount']);

    if (
      decodedCategory === null ||
      decodedSourceCount === null ||
      decodedNewItemCount === null
    ) {
      return null;
    }

    return {
      category: decodedCategory,
      sourceCount: decodedSourceCount,
      newItemCount: decodedNewItemCount
    };
  }
  return null;
}


/**
 * @type { ScanDetailType }
 */
export type ScanDetailType = {
  /**
   * @type { ScanType }
   * @memberof ScanDetailType
  */
  scan: ScanType;
  /**
   * @type { ScanSourceRunType[] }
   * @memberof ScanDetailType
  */
  sources: ScanSourceRunType[];
  /**
   * @type { ScanCategoryCountType[] }
   * @memberof ScanDetailType
  */
  categories: ScanCategoryCountType[];
};

export function decodeScanDetailType(rawInput: unknown): ScanDetailType | null {
  if (isJSON(rawInput)) {
    const decodedScan = decodeScanType(rawInput['scan']);
    const decodedSources = decodeArray(rawInput['sources'],decodeScanSourceRunType);
    const decodedCategories = decodeArray(rawInput['categories'],decodeScanCategoryCountType);

    if (
      decodedScan === null ||
      decodedSources === null ||
      decodedCategories === null
    ) {
      return null;
    }

    return {
      scan: decodedScan,
      sources: decodedSources,
      categories: decodedCategories
    };
  }
  return null;
}


/**
 * @type { ScanResultItemType }
 */
export type ScanResultItemType = {
  /**
   * @type { string }
   * @memberof ScanResultItemType
  */
  id: string;
  /**
   * @type { string }
   * @memberof ScanResultItemType
  */
  title: string;
  /**
   * @type { string }
   * @memberof ScanResultItemType
  */
  summary: string | null;
    /**
   * @type { string }
   * @memberof ScanResultItemType
  */
  publishedAt: string | null;
    /**
   * @type { string }
   * @memberof ScanResultItemType
  */
  collectedAt: string;
  /**
   * @type { number }
   * @memberof ScanResultItemType
  */
  wordCount: number;
  /**
   * @type { string }
   * @memberof ScanResultItemType
  */
  storyId: string | null;
    /**
   * @type { string }
   * @memberof ScanResultItemType
  */
  storyTitle: string | null;
  };

export function decodeScanResultItemType(rawInput: unknown): ScanResultItemType | null {
  if (isJSON(rawInput)) {
    const decodedId = decodeString(rawInput['id']);
    const decodedTitle = decodeString(rawInput['title']);
    const decodedSummary = decodeString(rawInput['summary']);
    const decodedPublishedAt = decodeString(rawInput['publishedAt']);
    const decodedCollectedAt = decodeString(rawInput['collectedAt']);
    const decodedWordCount = decodeNumber(rawInput['wordCount']);
    const decodedStoryId = decodeString(rawInput['storyId']);
    const decodedStoryTitle = decodeString(rawInput['storyTitle']);

    if (
      decodedId === null ||
      decodedTitle === null ||
      decodedCollectedAt === null ||
      decodedWordCount === null
    ) {
      return null;
    }

    return {
      id: decodedId,
      title: decodedTitle,
      summary: decodedSummary,
      publishedAt: decodedPublishedAt,
      collectedAt: decodedCollectedAt,
      wordCount: decodedWordCount,
      storyId: decodedStoryId,
      storyTitle: decodedStoryTitle
    };
  }
  return null;
}


/**
 * @type { ScanSourceResultType }
 */
export type ScanSourceResultType = {
  /**
   * @type { ScanSourceRunType }
   * @memberof ScanSourceResultType
  */
  run: ScanSourceRunType;
  /**
   * @type { ScanResultItemType[] }
   * @memberof ScanSourceResultType
  */
  items: ScanResultItemType[];
  /**
   * @type { number }
   * @memberof ScanSourceResultType
  */
  moreCount: number;
};

export function decodeScanSourceResultType(rawInput: unknown): ScanSourceResultType | null {
  if (isJSON(rawInput)) {
    const decodedRun = decodeScanSourceRunType(rawInput['run']);
    const decodedItems = decodeArray(rawInput['items'],decodeScanResultItemType);
    const decodedMoreCount = decodeNumber(rawInput['moreCount']);

    if (
      decodedRun === null ||
      decodedItems === null ||
      decodedMoreCount === null
    ) {
      return null;
    }

    return {
      run: decodedRun,
      items: decodedItems,
      moreCount: decodedMoreCount
    };
  }
  return null;
}


/**
 * @type { ScanResultsResponseType }
 */
export type ScanResultsResponseType = {
  /**
   * @type { ScanType }
   * @memberof ScanResultsResponseType
  */
  scan: ScanType;
  /**
   * @type { ScanSourceResultType[] }
   * @memberof ScanResultsResponseType
  */
  sources: ScanSourceResultType[];
};

export function decodeScanResultsResponseType(rawInput: unknown): ScanResultsResponseType | null {
  if (isJSON(rawInput)) {
    const decodedScan = decodeScanType(rawInput['scan']);
    const decodedSources = decodeArray(rawInput['sources'],decodeScanSourceResultType);

    if (
      decodedScan === null ||
      decodedSources === null
    ) {
      return null;
    }

    return {
      scan: decodedScan,
      sources: decodedSources
    };
  }
  return null;
}


/**
 * @type { StartScanRequestType }
 */
export type StartScanRequestType = {
  /**
   * @type { string[] }
   * @memberof StartScanRequestType
  */
  sourceIds: string[] | null;
  };

export function decodeStartScanRequestType(rawInput: unknown): StartScanRequestType | null {
  if (isJSON(rawInput)) {
    const decodedSourceIds = decodeArray(rawInput['sourceIds'],decodeString);


    return {
      sourceIds: decodedSourceIds
    };
  }
  return null;
}


/**
 * @type { ScanStepType }
 */
export type ScanStepType = {
  /**
   * @type { ScanStepNameType }
   * @memberof ScanStepType
  */
  name: ScanStepNameType;
  /**
   * @type { ScanStepStatusType }
   * @memberof ScanStepType
  */
  status: ScanStepStatusType;
  /**
   * @type { string }
   * @memberof ScanStepType
  */
  detail: string | null;
    /**
   * @type { number }
   * @memberof ScanStepType
  */
  done: number | null;
    /**
   * @type { number }
   * @memberof ScanStepType
  */
  total: number | null;
  };

export function decodeScanStepType(rawInput: unknown): ScanStepType | null {
  if (isJSON(rawInput)) {
    const decodedName = decodeScanStepNameType(rawInput['name']);
    const decodedStatus = decodeScanStepStatusType(rawInput['status']);
    const decodedDetail = decodeString(rawInput['detail']);
    const decodedDone = decodeNumber(rawInput['done']);
    const decodedTotal = decodeNumber(rawInput['total']);

    if (
      decodedName === null ||
      decodedStatus === null
    ) {
      return null;
    }

    return {
      name: decodedName,
      status: decodedStatus,
      detail: decodedDetail,
      done: decodedDone,
      total: decodedTotal
    };
  }
  return null;
}


/**
 * @type { ScanProgressType }
 */
export type ScanProgressType = {
  /**
   * @type { string }
   * @memberof ScanProgressType
  */
  scanId: string;
  /**
   * @type { ScanSourceType }
   * @memberof ScanProgressType
  */
  source: ScanSourceType;
  /**
   * @type { ScanSourceStatusType }
   * @memberof ScanProgressType
  */
  status: ScanSourceStatusType;
  /**
   * @type { ScanStepType[] }
   * @memberof ScanProgressType
  */
  steps: ScanStepType[];
};

export function decodeScanProgressType(rawInput: unknown): ScanProgressType | null {
  if (isJSON(rawInput)) {
    const decodedScanId = decodeString(rawInput['scanId']);
    const decodedSource = decodeScanSourceType(rawInput['source']);
    const decodedStatus = decodeScanSourceStatusType(rawInput['status']);
    const decodedSteps = decodeArray(rawInput['steps'],decodeScanStepType);

    if (
      decodedScanId === null ||
      decodedSource === null ||
      decodedStatus === null ||
      decodedSteps === null
    ) {
      return null;
    }

    return {
      scanId: decodedScanId,
      source: decodedSource,
      status: decodedStatus,
      steps: decodedSteps
    };
  }
  return null;
}


/**
 * @type { ScheduleRepeatType }
 */
export type ScheduleRepeatType =
  | 'hourly'
  | 'every-n-hours'
  | 'daily'
  | 'weekly'
  | 'on-arrival'
  | 'manual'
;

export function decodeScheduleRepeatType(rawInput: unknown): ScheduleRepeatType | null {
  switch (rawInput) {
    case 'hourly':
    case 'every-n-hours':
    case 'daily':
    case 'weekly':
    case 'on-arrival':
    case 'manual':
     return rawInput;
  }
  return null;
}


/**
 * @type { WeekdayType }
 */
export type WeekdayType =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday'
;

export function decodeWeekdayType(rawInput: unknown): WeekdayType | null {
  switch (rawInput) {
    case 'monday':
    case 'tuesday':
    case 'wednesday':
    case 'thursday':
    case 'friday':
    case 'saturday':
    case 'sunday':
     return rawInput;
  }
  return null;
}


/**
 * @type { RetryPolicyType }
 */
export type RetryPolicyType =
  | 'off'
  | 'once'
  | 'default'
;

export function decodeRetryPolicyType(rawInput: unknown): RetryPolicyType | null {
  switch (rawInput) {
    case 'off':
    case 'once':
    case 'default':
     return rawInput;
  }
  return null;
}


/**
 * @type { ActiveHoursType }
 */
export type ActiveHoursType = {
  /**
   * @type { string }
   * @memberof ActiveHoursType
  */
  from: string;
  /**
   * @type { string }
   * @memberof ActiveHoursType
  */
  to: string;
};

export function decodeActiveHoursType(rawInput: unknown): ActiveHoursType | null {
  if (isJSON(rawInput)) {
    const decodedFrom = decodeString(rawInput['from']);
    const decodedTo = decodeString(rawInput['to']);

    if (
      decodedFrom === null ||
      decodedTo === null
    ) {
      return null;
    }

    return {
      from: decodedFrom,
      to: decodedTo
    };
  }
  return null;
}


/**
 * @type { ScheduleType }
 */
export type ScheduleType = {
  /**
   * @type { string }
   * @memberof ScheduleType
  */
  id: string;
  /**
   * @type { string }
   * @memberof ScheduleType
  */
  name: string;
  /**
   * @type { ScheduleRepeatType }
   * @memberof ScheduleType
  */
  repeat: ScheduleRepeatType;
  /**
   * @type { number }
   * @memberof ScheduleType
  */
  everyHours: number | null;
    /**
   * @type { number }
   * @memberof ScheduleType
  */
  minute: number | null;
    /**
   * @type { string }
   * @memberof ScheduleType
  */
  time: string | null;
    /**
   * @type { WeekdayType }
   * @memberof ScheduleType
  */
  weekday: WeekdayType | null;
    /**
   * @type { ActiveHoursType }
   * @memberof ScheduleType
  */
  activeHours: ActiveHoursType | null;
    /**
   * @type { RetryPolicyType }
   * @memberof ScheduleType
  */
  retry: RetryPolicyType;
  /**
   * @type { number }
   * @memberof ScheduleType
  */
  sourceCount: number;
  /**
   * @type { string }
   * @memberof ScheduleType
  */
  coverage: string | null;
    /**
   * @type { string }
   * @memberof ScheduleType
  */
  nextRunAt: string | null;
  };

export function decodeScheduleType(rawInput: unknown): ScheduleType | null {
  if (isJSON(rawInput)) {
    const decodedId = decodeString(rawInput['id']);
    const decodedName = decodeString(rawInput['name']);
    const decodedRepeat = decodeScheduleRepeatType(rawInput['repeat']);
    const decodedEveryHours = decodeNumber(rawInput['everyHours']);
    const decodedMinute = decodeNumber(rawInput['minute']);
    const decodedTime = decodeString(rawInput['time']);
    const decodedWeekday = decodeWeekdayType(rawInput['weekday']);
    const decodedActiveHours = decodeActiveHoursType(rawInput['activeHours']);
    const decodedRetry = decodeRetryPolicyType(rawInput['retry']);
    const decodedSourceCount = decodeNumber(rawInput['sourceCount']);
    const decodedCoverage = decodeString(rawInput['coverage']);
    const decodedNextRunAt = decodeString(rawInput['nextRunAt']);

    if (
      decodedId === null ||
      decodedName === null ||
      decodedRepeat === null ||
      decodedRetry === null ||
      decodedSourceCount === null
    ) {
      return null;
    }

    return {
      id: decodedId,
      name: decodedName,
      repeat: decodedRepeat,
      everyHours: decodedEveryHours,
      minute: decodedMinute,
      time: decodedTime,
      weekday: decodedWeekday,
      activeHours: decodedActiveHours,
      retry: decodedRetry,
      sourceCount: decodedSourceCount,
      coverage: decodedCoverage,
      nextRunAt: decodedNextRunAt
    };
  }
  return null;
}


/**
 * @type { ScheduleListResponseType }
 */
export type ScheduleListResponseType = {
  /**
   * @type { ScheduleType[] }
   * @memberof ScheduleListResponseType
  */
  items: ScheduleType[];
  /**
   * @type { number }
   * @memberof ScheduleListResponseType
  */
  scheduledSourceCount: number;
  /**
   * @type { number }
   * @memberof ScheduleListResponseType
  */
  manualSourceCount: number;
};

export function decodeScheduleListResponseType(rawInput: unknown): ScheduleListResponseType | null {
  if (isJSON(rawInput)) {
    const decodedItems = decodeArray(rawInput['items'],decodeScheduleType);
    const decodedScheduledSourceCount = decodeNumber(rawInput['scheduledSourceCount']);
    const decodedManualSourceCount = decodeNumber(rawInput['manualSourceCount']);

    if (
      decodedItems === null ||
      decodedScheduledSourceCount === null ||
      decodedManualSourceCount === null
    ) {
      return null;
    }

    return {
      items: decodedItems,
      scheduledSourceCount: decodedScheduledSourceCount,
      manualSourceCount: decodedManualSourceCount
    };
  }
  return null;
}


/**
 * @type { ScheduleRequestType }
 */
export type ScheduleRequestType = {
  /**
   * @type { string }
   * @memberof ScheduleRequestType
  */
  name: string;
  /**
   * @type { ScheduleRepeatType }
   * @memberof ScheduleRequestType
  */
  repeat: ScheduleRepeatType;
  /**
   * @type { number }
   * @memberof ScheduleRequestType
  */
  everyHours: number | null;
    /**
   * @type { number }
   * @memberof ScheduleRequestType
  */
  minute: number | null;
    /**
   * @type { string }
   * @memberof ScheduleRequestType
  */
  time: string | null;
    /**
   * @type { WeekdayType }
   * @memberof ScheduleRequestType
  */
  weekday: WeekdayType | null;
    /**
   * @type { ActiveHoursType }
   * @memberof ScheduleRequestType
  */
  activeHours: ActiveHoursType | null;
    /**
   * @type { RetryPolicyType }
   * @memberof ScheduleRequestType
  */
  retry: RetryPolicyType;
  /**
   * @type { string[] }
   * @memberof ScheduleRequestType
  */
  sourceIds: string[];
};

export function decodeScheduleRequestType(rawInput: unknown): ScheduleRequestType | null {
  if (isJSON(rawInput)) {
    const decodedName = decodeString(rawInput['name']);
    const decodedRepeat = decodeScheduleRepeatType(rawInput['repeat']);
    const decodedEveryHours = decodeNumber(rawInput['everyHours']);
    const decodedMinute = decodeNumber(rawInput['minute']);
    const decodedTime = decodeString(rawInput['time']);
    const decodedWeekday = decodeWeekdayType(rawInput['weekday']);
    const decodedActiveHours = decodeActiveHoursType(rawInput['activeHours']);
    const decodedRetry = decodeRetryPolicyType(rawInput['retry']);
    const decodedSourceIds = decodeArray(rawInput['sourceIds'],decodeString);

    if (
      decodedName === null ||
      decodedRepeat === null ||
      decodedRetry === null ||
      decodedSourceIds === null
    ) {
      return null;
    }

    return {
      name: decodedName,
      repeat: decodedRepeat,
      everyHours: decodedEveryHours,
      minute: decodedMinute,
      time: decodedTime,
      weekday: decodedWeekday,
      activeHours: decodedActiveHours,
      retry: decodedRetry,
      sourceIds: decodedSourceIds
    };
  }
  return null;
}


/**
 * @type { ScanRulesType }
 */
export type ScanRulesType = {
  /**
   * @type { number }
   * @memberof ScanRulesType
  */
  retryCount: number;
  /**
   * @type { number }
   * @memberof ScanRulesType
  */
  retryIntervalMinutes: number;
  /**
   * @type { ActiveHoursType }
   * @memberof ScanRulesType
  */
  quietHours: ActiveHoursType | null;
    /**
   * @type { number }
   * @memberof ScanRulesType
  */
  concurrency: number;
  /**
   * @type { number }
   * @memberof ScanRulesType
  */
  failingAfterHours: number;
  /**
   * @type { boolean }
   * @memberof ScanRulesType
  */
  paused: boolean;
};

export function decodeScanRulesType(rawInput: unknown): ScanRulesType | null {
  if (isJSON(rawInput)) {
    const decodedRetryCount = decodeNumber(rawInput['retryCount']);
    const decodedRetryIntervalMinutes = decodeNumber(rawInput['retryIntervalMinutes']);
    const decodedQuietHours = decodeActiveHoursType(rawInput['quietHours']);
    const decodedConcurrency = decodeNumber(rawInput['concurrency']);
    const decodedFailingAfterHours = decodeNumber(rawInput['failingAfterHours']);
    const decodedPaused = decodeBoolean(rawInput['paused']);

    if (
      decodedRetryCount === null ||
      decodedRetryIntervalMinutes === null ||
      decodedConcurrency === null ||
      decodedFailingAfterHours === null ||
      decodedPaused === null
    ) {
      return null;
    }

    return {
      retryCount: decodedRetryCount,
      retryIntervalMinutes: decodedRetryIntervalMinutes,
      quietHours: decodedQuietHours,
      concurrency: decodedConcurrency,
      failingAfterHours: decodedFailingAfterHours,
      paused: decodedPaused
    };
  }
  return null;
}




