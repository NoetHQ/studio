import { isJSON, decodeString, _decodeString , decodeNumber, _decodeNumber  } from 'type-decoder';

/**
 * @type { NavEditionType }
 */
export type NavEditionType = {
  /**
   * @type { string }
   * @memberof NavEditionType
  */
  id: string;
  /**
   * @type { number }
   * @memberof NavEditionType
  */
  number: number;
  /**
   * @type { number }
   * @memberof NavEditionType
  */
  approvedPages: number;
  /**
   * @type { number }
   * @memberof NavEditionType
  */
  totalPages: number;
};

export function decodeNavEditionType(rawInput: unknown): NavEditionType | null {
  if (isJSON(rawInput)) {
    const decodedId = decodeString(rawInput['id']);
    const decodedNumber = decodeNumber(rawInput['number']);
    const decodedApprovedPages = decodeNumber(rawInput['approvedPages']);
    const decodedTotalPages = decodeNumber(rawInput['totalPages']);

    if (
      decodedId === null ||
      decodedNumber === null ||
      decodedApprovedPages === null ||
      decodedTotalPages === null
    ) {
      return null;
    }

    return {
      id: decodedId,
      number: decodedNumber,
      approvedPages: decodedApprovedPages,
      totalPages: decodedTotalPages
    };
  }
  return null;
}


/**
 * @type { NavUserType }
 */
export type NavUserType = {
  /**
   * @type { string }
   * @memberof NavUserType
  */
  name: string;
};

export function decodeNavUserType(rawInput: unknown): NavUserType | null {
  if (isJSON(rawInput)) {
    const decodedName = decodeString(rawInput['name']);

    if (
      decodedName === null
    ) {
      return null;
    }

    return {
      name: decodedName
    };
  }
  return null;
}


/**
 * @type { NavSummaryType }
 */
export type NavSummaryType = {
  /**
   * @type { number }
   * @memberof NavSummaryType
  */
  sources: number;
  /**
   * @type { number }
   * @memberof NavSummaryType
  */
  failingScans: number;
  /**
   * @type { number }
   * @memberof NavSummaryType
  */
  items: number;
  /**
   * @type { number }
   * @memberof NavSummaryType
  */
  stories: number;
  /**
   * @type { NavEditionType }
   * @memberof NavSummaryType
  */
  edition: NavEditionType | null;
    /**
   * @type { NavUserType }
   * @memberof NavSummaryType
  */
  user: NavUserType;
};

export function decodeNavSummaryType(rawInput: unknown): NavSummaryType | null {
  if (isJSON(rawInput)) {
    const decodedSources = decodeNumber(rawInput['sources']);
    const decodedFailingScans = decodeNumber(rawInput['failingScans']);
    const decodedItems = decodeNumber(rawInput['items']);
    const decodedStories = decodeNumber(rawInput['stories']);
    const decodedEdition = decodeNavEditionType(rawInput['edition']);
    const decodedUser = decodeNavUserType(rawInput['user']);

    if (
      decodedSources === null ||
      decodedFailingScans === null ||
      decodedItems === null ||
      decodedStories === null ||
      decodedUser === null
    ) {
      return null;
    }

    return {
      sources: decodedSources,
      failingScans: decodedFailingScans,
      items: decodedItems,
      stories: decodedStories,
      edition: decodedEdition,
      user: decodedUser
    };
  }
  return null;
}




