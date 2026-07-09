import type { Router } from 'vue-router';
import type {
  ClearedCatalogWidgetFacet,
  UpdatedCatalogWidgetFacet,
} from '../model.ts';
import { FacetDtoTypeEnum } from '~/entities/catalog/model';

export const catalogWidgetFacetStoreActions = {
  updateFacetViaClientRedirect,
  clearFacetViaClientRedirect,
};

function updateFacetViaClientRedirect(
  router: Router,
  updatedFacet: UpdatedCatalogWidgetFacet,
) {
  const { type, code, value } = updatedFacet;

  const query = { ...router.currentRoute.value.query };
  const stringValue = String(value);

  if (type === FacetDtoTypeEnum.Number) {
    query[updatedFacet.postfix ? `${code}.${updatedFacet.postfix}` : code] =
      stringValue;

    return router.replace({ query });
  }

  const { checked } = updatedFacet;
  const current = query[code];

  if (checked) {
    if (current) {
      query[code] = Array.isArray(current)
        ? [...current, stringValue]
        : [current, stringValue];
    } else {
      query[code] = stringValue;
    }
  } else if (current) {
    if (Array.isArray(current)) {
      query[code] = current.filter((v) => v !== stringValue);
    } else {
      delete query[code];
    }
  }

  return router.replace({ query });
}

async function clearFacetViaClientRedirect(
  router: Router,
  clearedFacet: ClearedCatalogWidgetFacet,
) {
  const query = { ...router.currentRoute.value.query };
  let key = clearedFacet.code;

  if (clearedFacet.type === FacetDtoTypeEnum.Number && clearedFacet.postfix) {
    key = `${clearedFacet.code}.${clearedFacet.postfix}`;
  }

  if (!query[key]) return null;

  if (clearedFacet.type === FacetDtoTypeEnum.String && clearedFacet.nameValue) {
    const queryValue = query[key];

    if (
      Array.isArray(queryValue) &&
      queryValue.includes(clearedFacet.nameValue)
    ) {
      query[key] = queryValue.filter((name) => name !== clearedFacet.nameValue);

      return router.replace({ query });
    }
  }

  delete query[key];

  return router.replace({ query });
}
