/**
 * The device profile the app registers with Audible as: an "Audible for
 * iPhone" install.
 *
 * Since October 2026 Audible refuses download licences ("CustomerThrottled")
 * to devices registered with the old profile (32-hex serial, app 3.56.2,
 * iOS 15.0.0, software 35602678). These values follow the `audible` Python
 * package 0.13.1 (mkb79/Audible#910), whose author saw the new profile granted
 * where the old one was denied. A registration keeps the profile it was made
 * with, so existing accounts must sign in again to pick this up.
 */

export const DEVICE_TYPE = "A2CZJZGLK2JJVM";
export const APP_VERSION = "4.60";
export const OS_VERSION = "26.2";
export const SOFTWARE_VERSION = "46000856";
