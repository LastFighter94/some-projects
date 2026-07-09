#!/bin/sh
if [ "$SERAFIMA_COMMIT_BRANCH" == "$SERAFIMA_DEFAULT_BRANCH" ]
then
  NEED_CURL_URL="$HARBOR_URL/api/v2.0/projects/$HARBOR_PROJECT/repositories/$CI_PROJECT_NAME-prod/artifacts"
  NEED_NAME_PROJECT="$CI_PROJECT_NAME-prod"
elif [ "$SERAFIMA_COMMIT_BRANCH" == "preprod" ]
then
  NEED_CURL_URL="$HARBOR_URL/api/v2.0/projects/$HARBOR_PROJECT/repositories/$CI_PROJECT_NAME-preprod/artifacts"
  NEED_NAME_PROJECT="$CI_PROJECT_NAME-preprod"
else
  NEED_CURL_URL="$HARBOR_URL/api/v2.0/projects/$HARBOR_PROJECT/repositories/$CI_PROJECT_NAME-dev/artifacts"
  NEED_NAME_PROJECT="$CI_PROJECT_NAME-dev"
fi

GET_INFORMATION_ABOUT_IMAGE_LENGTH=$(curl -k -u $HARBOR_USERNAME:$HARBOR_PASSWORD -X GET "$NEED_CURL_URL" -H "Content-Type: application/json"  | jq '.' | jq length)

GET_INFORMATION_ABOUT_IMAGE_PYTHON_VERSION=$(curl -k -u $HARBOR_USERNAME:$HARBOR_PASSWORD -X GET "$NEED_CURL_URL" -H "Content-Type: application/json" | jq -r '.[0].tags[0].name' | grep -Eo '^[0-9].[0-9]')

if [ "$GET_INFORMATION_ABOUT_IMAGE_LENGTH" == "0" -o "$VERSION_APP" != "$GET_INFORMATION_ABOUT_IMAGE_PYTHON_VERSION" ]
then
  SERAFIMA_DOCKER_TAG="$VERSION_APP.1"
else
  CURENT_LAST_INDEX=$(curl -k -u $HARBOR_USERNAME:$HARBOR_PASSWORD -X GET "$NEED_CURL_URL" -H "Content-Type: application/json"  | jq -r '.[0].tags[0].name' | grep -Eo '[0-9]+$')
  SERAFIMA_DOCKER_TAG="$VERSION_APP.$((++CURENT_LAST_INDEX))"
fi
echo "SERAFIMA_DOCKER_TAG=${SERAFIMA_DOCKER_TAG}" >> build.env
echo "NEED_NAME_PROJECT=${NEED_NAME_PROJECT}" >> build.env
