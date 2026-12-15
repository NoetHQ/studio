import { type SourceCategoryType, decodeSourceCategoryType,  type PageInfoType, decodePageInfoType  } from './Common';
import { isJSON, decodeString, _decodeString , decodeBoolean, _decodeBoolean , decodeNumber, _decodeNumber , decodeArray, _decodeArray  } from 'type-decoder';

/**
 * @type { SourceHealthType }
 */
export type SourceHealthType =
  | 'healthy'
  | 'degraded'
  | 'failing'
  | 'disabled'
;

export function decodeSourceHealthType(rawInput: unknown): SourceHealthType | null {
  switch (rawInput) {
    case 'healthy':
    case 'degraded':
    case 'failing':
    case 'disabled':
     return rawInput;
  }
  return null;
}


/**
 * @type { SourceHealthFilterType }
 */
export type SourceHealthFilterType =
  | 'all'
  | 'healthy'
  | 'degraded'
  | 'failing'
  | 'disabled'
;

export function decodeSourceHealthFilterType(rawInput: unknown): SourceHealthFilterType | null {
  switch (rawInput) {
    case 'all':
    case 'healthy':
    case 'degraded':
    case 'failing':
    case 'disabled':
     return rawInput;
  }
  return null;
}


/**
 * @type { SourceSortType }
 */
export type SourceSortType =
  | 'lastScan'
  | 'name'
  | 'health'
;

export function decodeSourceSortType(rawInput: unknown): SourceSortType | null {
  switch (rawInput) {
    case 'lastScan':
    case 'name':
    case 'health':
     return rawInput;
  }
  return null;
}


/**
 * @type { SourceScheduleRefType }
 */
export type SourceScheduleRefType = {
  /**
   * @type { string }
   * @memberof SourceScheduleRefType
  */
  id: string;
  /**
   * @type { string }
   * @memberof SourceScheduleRefType
  */
  name: string;
};

export function decodeSourceScheduleRefType(rawInput: unknown): SourceScheduleRefType | null {
  if (isJSON(rawInput)) {
    const decodedId = decodeString(rawInput['id']);
    const decodedName = decodeString(rawInput['name']);

    if (
      decodedId === null ||
      decodedName === null
    ) {
      return null;
    }

    return {
      id: decodedId,
      name: decodedName
    };
  }
  return null;
}


/**
 * @type { SourceType }
 */
export type SourceType = {
  /**
   * @type { string }
   * @memberof SourceType
  */
  id: string;
  /**
   * @type { string }
   * @memberof SourceType
  */
  name: string;
  /**
   * @description Feed URL, site, handle or inbox address, as shown under the name
   * @type { string }
   * @memberof SourceType
  */
  address: string;
  /**
   * @type { string }
   * @memberof SourceType
  */
  description: string | null;
    /**
   * @type { SourceCategoryType }
   * @memberof SourceType
  */
  category: SourceCategoryType;
  /**
   * @type { SourceHealthType }
   * @memberof SourceType
  */
  health: SourceHealthType;
  /**
   * @type { boolean }
   * @memberof SourceType
  */
  isScanning: boolean;
  /**
   * @type { boolean }
   * @memberof SourceType
  */
  enabled: boolean;
  /**
   * @type { SourceScheduleRefType }
   * @memberof SourceType
  */
  schedule: SourceScheduleRefType | null;
    /**
   * @type { string }
   * @memberof SourceType
  */
  lastScanAt: string | null;
  };

export function decodeSourceType(rawInput: unknown): SourceType | null {
  if (isJSON(rawInput)) {
    const decodedId = decodeString(rawInput['id']);
    const decodedName = decodeString(rawInput['name']);
    const decodedAddress = decodeString(rawInput['address']);
    const decodedDescription = decodeString(rawInput['description']);
    const decodedCategory = decodeSourceCategoryType(rawInput['category']);
    const decodedHealth = decodeSourceHealthType(rawInput['health']);
    const decodedIsScanning = decodeBoolean(rawInput['isScanning']);
    const decodedEnabled = decodeBoolean(rawInput['enabled']);
    const decodedSchedule = decodeSourceScheduleRefType(rawInput['schedule']);
    const decodedLastScanAt = decodeString(rawInput['lastScanAt']);

    if (
      decodedId === null ||
      decodedName === null ||
      decodedAddress === null ||
      decodedCategory === null ||
      decodedHealth === null ||
      decodedIsScanning === null ||
      decodedEnabled === null
    ) {
      return null;
    }

    return {
      id: decodedId,
      name: decodedName,
      address: decodedAddress,
      description: decodedDescription,
      category: decodedCategory,
      health: decodedHealth,
      isScanning: decodedIsScanning,
      enabled: decodedEnabled,
      schedule: decodedSchedule,
      lastScanAt: decodedLastScanAt
    };
  }
  return null;
}


/**
 * @type { SourceListQueryType }
 */
export type SourceListQueryType = {
  /**
   * @type { SourceCategoryType }
   * @memberof SourceListQueryType
  */
  category: SourceCategoryType | null;
    /**
   * @type { SourceHealthFilterType }
   * @memberof SourceListQueryType
  */
  health: SourceHealthFilterType;
  /**
   * @type { SourceSortType }
   * @memberof SourceListQueryType
  */
  sort: SourceSortType;
  /**
   * @type { string }
   * @memberof SourceListQueryType
  */
  search: string | null;
    /**
   * @type { string }
   * @memberof SourceListQueryType
  */
  cursor: string | null;
    /**
   * @type { number }
   * @memberof SourceListQueryType
  */
  limit: number | null;
  };

export function decodeSourceListQueryType(rawInput: unknown): SourceListQueryType | null {
  if (isJSON(rawInput)) {
    const decodedCategory = decodeSourceCategoryType(rawInput['category']);
    const decodedHealth = decodeSourceHealthFilterType(rawInput['health']);
    const decodedSort = decodeSourceSortType(rawInput['sort']);
    const decodedSearch = decodeString(rawInput['search']);
    const decodedCursor = decodeString(rawInput['cursor']);
    const decodedLimit = decodeNumber(rawInput['limit']);

    if (
      decodedHealth === null ||
      decodedSort === null
    ) {
      return null;
    }

    return {
      category: decodedCategory,
      health: decodedHealth,
      sort: decodedSort,
      search: decodedSearch,
      cursor: decodedCursor,
      limit: decodedLimit
    };
  }
  return null;
}


/**
 * @type { SourceCountsType }
 */
export type SourceCountsType = {
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  all: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  rss: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  website: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  x: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  youtube: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  newsletter: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  podcast: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  healthy: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  degraded: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  failing: number;
  /**
   * @type { number }
   * @memberof SourceCountsType
  */
  disabled: number;
  /**
   * @description Sources matching the current category, health and search
   * @type { number }
   * @memberof SourceCountsType
  */
  matching: number;
};

export function decodeSourceCountsType(rawInput: unknown): SourceCountsType | null {
  if (isJSON(rawInput)) {
    const decodedAll = decodeNumber(rawInput['all']);
    const decodedRss = decodeNumber(rawInput['rss']);
    const decodedWebsite = decodeNumber(rawInput['website']);
    const decodedX = decodeNumber(rawInput['x']);
    const decodedYoutube = decodeNumber(rawInput['youtube']);
    const decodedNewsletter = decodeNumber(rawInput['newsletter']);
    const decodedPodcast = decodeNumber(rawInput['podcast']);
    const decodedHealthy = decodeNumber(rawInput['healthy']);
    const decodedDegraded = decodeNumber(rawInput['degraded']);
    const decodedFailing = decodeNumber(rawInput['failing']);
    const decodedDisabled = decodeNumber(rawInput['disabled']);
    const decodedMatching = decodeNumber(rawInput['matching']);

    if (
      decodedAll === null ||
      decodedRss === null ||
      decodedWebsite === null ||
      decodedX === null ||
      decodedYoutube === null ||
      decodedNewsletter === null ||
      decodedPodcast === null ||
      decodedHealthy === null ||
      decodedDegraded === null ||
      decodedFailing === null ||
      decodedDisabled === null ||
      decodedMatching === null
    ) {
      return null;
    }

    return {
      all: decodedAll,
      rss: decodedRss,
      website: decodedWebsite,
      x: decodedX,
      youtube: decodedYoutube,
      newsletter: decodedNewsletter,
      podcast: decodedPodcast,
      healthy: decodedHealthy,
      degraded: decodedDegraded,
      failing: decodedFailing,
      disabled: decodedDisabled,
      matching: decodedMatching
    };
  }
  return null;
}


/**
 * @type { SourceListResponseType }
 */
export type SourceListResponseType = {
  /**
   * @type { SourceType[] }
   * @memberof SourceListResponseType
  */
  items: SourceType[];
  /**
   * @type { SourceCountsType }
   * @memberof SourceListResponseType
  */
  counts: SourceCountsType;
  /**
   * @type { PageInfoType }
   * @memberof SourceListResponseType
  */
  page: PageInfoType;
};

export function decodeSourceListResponseType(rawInput: unknown): SourceListResponseType | null {
  if (isJSON(rawInput)) {
    const decodedItems = decodeArray(rawInput['items'],decodeSourceType);
    const decodedCounts = decodeSourceCountsType(rawInput['counts']);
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
 * @type { SetSourceEnabledRequestType }
 */
export type SetSourceEnabledRequestType = {
  /**
   * @type { boolean }
   * @memberof SetSourceEnabledRequestType
  */
  enabled: boolean;
};

export function decodeSetSourceEnabledRequestType(rawInput: unknown): SetSourceEnabledRequestType | null {
  if (isJSON(rawInput)) {
    const decodedEnabled = decodeBoolean(rawInput['enabled']);

    if (
      decodedEnabled === null
    ) {
      return null;
    }

    return {
      enabled: decodedEnabled
    };
  }
  return null;
}


/**
 * @type { SourceAddedViaType }
 * @description How the source was added
 */
export type SourceAddedViaType =
  | 'manual'
  | 'csv-import'
;

export function decodeSourceAddedViaType(rawInput: unknown): SourceAddedViaType | null {
  switch (rawInput) {
    case 'manual':
    case 'csv-import':
     return rawInput;
  }
  return null;
}


/**
 * @type { SourceRankingWeightType }
 */
export type SourceRankingWeightType = {
  /**
   * @description Ranking multiplier, e.g. 1 for 1x
   * @type { number }
   * @memberof SourceRankingWeightType
  */
  multiplier: number;
  /**
   * @description Plain word for the multiplier, e.g. normal
   * @type { string }
   * @memberof SourceRankingWeightType
  */
  weightName: string;
  /**
   * @description Publisher the weight is set on
   * @type { string }
   * @memberof SourceRankingWeightType
  */
  publisherName: string;
};

export function decodeSourceRankingWeightType(rawInput: unknown): SourceRankingWeightType | null {
  if (isJSON(rawInput)) {
    const decodedMultiplier = decodeNumber(rawInput['multiplier']);
    const decodedWeightName = decodeString(rawInput['weightName']);
    const decodedPublisherName = decodeString(rawInput['publisherName']);

    if (
      decodedMultiplier === null ||
      decodedWeightName === null ||
      decodedPublisherName === null
    ) {
      return null;
    }

    return {
      multiplier: decodedMultiplier,
      weightName: decodedWeightName,
      publisherName: decodedPublisherName
    };
  }
  return null;
}


/**
 * @type { SourceDetailType }
 */
export type SourceDetailType = {
  /**
   * @type { string }
   * @memberof SourceDetailType
  */
  id: string;
  /**
   * @type { string }
   * @memberof SourceDetailType
  */
  name: string;
  /**
   * @type { string }
   * @memberof SourceDetailType
  */
  address: string;
  /**
   * @type { string }
   * @memberof SourceDetailType
  */
  description: string | null;
    /**
   * @type { SourceCategoryType }
   * @memberof SourceDetailType
  */
  category: SourceCategoryType;
  /**
   * @description Shown after the category, e.g. full feed in "RSS, full feed"
   * @type { string }
   * @memberof SourceDetailType
  */
  categorySubtype: string | null;
    /**
   * @type { string }
   * @memberof SourceDetailType
  */
  sectionName: string | null;
    /**
   * @type { SourceHealthType }
   * @memberof SourceDetailType
  */
  health: SourceHealthType;
  /**
   * @type { boolean }
   * @memberof SourceDetailType
  */
  isScanning: boolean;
  /**
   * @type { boolean }
   * @memberof SourceDetailType
  */
  enabled: boolean;
  /**
   * @type { SourceScheduleRefType }
   * @memberof SourceDetailType
  */
  schedule: SourceScheduleRefType | null;
    /**
   * @type { string }
   * @memberof SourceDetailType
  */
  lastScanAt: string | null;
    /**
   * @type { string }
   * @memberof SourceDetailType
  */
  nextScanAt: string | null;
    /**
   * @type { SourceAddedViaType }
   * @memberof SourceDetailType
  */
  addedVia: SourceAddedViaType;
  /**
   * @description Row in the imported CSV, when addedVia is csv-import
   * @type { number }
   * @memberof SourceDetailType
  */
  csvRowNumber: number | null;
    /**
   * @type { SourceRankingWeightType }
   * @memberof SourceDetailType
  */
  rankingWeight: SourceRankingWeightType;
  /**
   * @type { string }
   * @memberof SourceDetailType
  */
  addedAt: string;
};

export function decodeSourceDetailType(rawInput: unknown): SourceDetailType | null {
  if (isJSON(rawInput)) {
    const decodedId = decodeString(rawInput['id']);
    const decodedName = decodeString(rawInput['name']);
    const decodedAddress = decodeString(rawInput['address']);
    const decodedDescription = decodeString(rawInput['description']);
    const decodedCategory = decodeSourceCategoryType(rawInput['category']);
    const decodedCategorySubtype = decodeString(rawInput['categorySubtype']);
    const decodedSectionName = decodeString(rawInput['sectionName']);
    const decodedHealth = decodeSourceHealthType(rawInput['health']);
    const decodedIsScanning = decodeBoolean(rawInput['isScanning']);
    const decodedEnabled = decodeBoolean(rawInput['enabled']);
    const decodedSchedule = decodeSourceScheduleRefType(rawInput['schedule']);
    const decodedLastScanAt = decodeString(rawInput['lastScanAt']);
    const decodedNextScanAt = decodeString(rawInput['nextScanAt']);
    const decodedAddedVia = decodeSourceAddedViaType(rawInput['addedVia']);
    const decodedCsvRowNumber = decodeNumber(rawInput['csvRowNumber']);
    const decodedRankingWeight = decodeSourceRankingWeightType(rawInput['rankingWeight']);
    const decodedAddedAt = decodeString(rawInput['addedAt']);

    if (
      decodedId === null ||
      decodedName === null ||
      decodedAddress === null ||
      decodedCategory === null ||
      decodedHealth === null ||
      decodedIsScanning === null ||
      decodedEnabled === null ||
      decodedAddedVia === null ||
      decodedRankingWeight === null ||
      decodedAddedAt === null
    ) {
      return null;
    }

    return {
      id: decodedId,
      name: decodedName,
      address: decodedAddress,
      description: decodedDescription,
      category: decodedCategory,
      categorySubtype: decodedCategorySubtype,
      sectionName: decodedSectionName,
      health: decodedHealth,
      isScanning: decodedIsScanning,
      enabled: decodedEnabled,
      schedule: decodedSchedule,
      lastScanAt: decodedLastScanAt,
      nextScanAt: decodedNextScanAt,
      addedVia: decodedAddedVia,
      csvRowNumber: decodedCsvRowNumber,
      rankingWeight: decodedRankingWeight,
      addedAt: decodedAddedAt
    };
  }
  return null;
}




