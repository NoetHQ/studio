import { isJSON, decodeString, _decodeString , decodeUnknown , decodeBoolean, _decodeBoolean  } from 'type-decoder';

/**
 * @type { ApiErrorType }
 */
export type ApiErrorType = {
  /**
   * @type { string }
   * @memberof ApiErrorType
  */
  code: string;
  /**
   * @type { string }
   * @memberof ApiErrorType
  */
  message: string;
  /**
   * @type { unknown }
   * @memberof ApiErrorType
  */
  details: unknown | null;
  };

export function decodeApiErrorType(rawInput: unknown): ApiErrorType | null {
  if (isJSON(rawInput)) {
    const decodedCode = decodeString(rawInput['code']);
    const decodedMessage = decodeString(rawInput['message']);
    const decodedDetails = decodeUnknown(rawInput['details']);

    if (
      decodedCode === null ||
      decodedMessage === null
    ) {
      return null;
    }

    return {
      code: decodedCode,
      message: decodedMessage,
      details: decodedDetails
    };
  }
  return null;
}


/**
 * @type { PageInfoType }
 */
export type PageInfoType = {
  /**
   * @type { string }
   * @memberof PageInfoType
  */
  nextCursor: string | null;
    /**
   * @type { boolean }
   * @memberof PageInfoType
  */
  hasMore: boolean;
};

export function decodePageInfoType(rawInput: unknown): PageInfoType | null {
  if (isJSON(rawInput)) {
    const decodedNextCursor = decodeString(rawInput['nextCursor']);
    const decodedHasMore = decodeBoolean(rawInput['hasMore']);

    if (
      decodedHasMore === null
    ) {
      return null;
    }

    return {
      nextCursor: decodedNextCursor,
      hasMore: decodedHasMore
    };
  }
  return null;
}


/**
 * @type { SourceCategoryType }
 */
export type SourceCategoryType =
  | 'rss'
  | 'website'
  | 'x'
  | 'youtube'
  | 'newsletter'
  | 'podcast'
;

export function decodeSourceCategoryType(rawInput: unknown): SourceCategoryType | null {
  switch (rawInput) {
    case 'rss':
    case 'website':
    case 'x':
    case 'youtube':
    case 'newsletter':
    case 'podcast':
     return rawInput;
  }
  return null;
}




