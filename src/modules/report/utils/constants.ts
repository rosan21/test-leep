//  ============================================================================
//  CONFIG IMPORTS
//  ============================================================================
import { awsConfig } from "@/config";

// ============================================================================
// CONSTANTS
// ============================================================================
const IMAGES_PATH = `${awsConfig.s3.assetBaseUrl}/images`;
const DATA_REPORT_IMAGES_PATH = `${IMAGES_PATH}/data_report`;
// const NINEBOX_IMAGES_PATH = `${IMAGES_PATH}/ninebox`;
const NINEBOX_IMAGES_PATH = `../../../assets/images/ninebox`;

const COMMON_IMAGES_PATH = `${DATA_REPORT_IMAGES_PATH}/common`;

const FOOTER_IMAGE_PATH = `${COMMON_IMAGES_PATH}/footer`;
const METER_IMAGE_PATH = `${COMMON_IMAGES_PATH}/meter_image`;

const GRADE_6_IMAGES_PATH = `${DATA_REPORT_IMAGES_PATH}/grade6`;
const GRADE_9_IMAGES_PATH = `${DATA_REPORT_IMAGES_PATH}/grade9`;
const GRADE_10_IMAGES_PATH = `${DATA_REPORT_IMAGES_PATH}/grade10`;

// ============================================================================
// EXPORT CONSTANTS
// ============================================================================
export {
  IMAGES_PATH,
  DATA_REPORT_IMAGES_PATH,
  COMMON_IMAGES_PATH,
  FOOTER_IMAGE_PATH,
  METER_IMAGE_PATH,
  NINEBOX_IMAGES_PATH,
  GRADE_6_IMAGES_PATH,
  GRADE_9_IMAGES_PATH,
  GRADE_10_IMAGES_PATH,
};
