"use client";

/**
 * Lazy handles for the course page bodies.
 *
 * A course route renders either its English page component or the shared
 * CoursePageTemplate (other locales). Importing both from the server wrapper
 * puts both client bundles on every page. Loading them through next/dynamic
 * from a client module makes each its own chunk, and only the one that is
 * actually rendered is sent (it is still server-rendered into the HTML).
 */
import dynamic from "next/dynamic";

export const CoursePageTemplateLazy = dynamic(() => import("./CoursePageTemplate"));
export const Course100HourEnglishLazy = dynamic(() => import("./Course100HourEnglish"));
export const Course300HourEnglishLazy = dynamic(() => import("./Course300HourEnglish"));
export const Course100HourRishikeshEnglishLazy = dynamic(() => import("./Course100HourRishikeshEnglish"));
export const Course200HourRishikeshEnglishLazy = dynamic(() => import("./Course200HourRishikeshEnglish"));
export const Course300HourRishikeshEnglishLazy = dynamic(() => import("./Course300HourRishikeshEnglish"));
export const Course100HourVarkalaEnglishLazy = dynamic(() => import("./Course100HourVarkalaEnglish"));
export const Course200HourVarkalaEnglishLazy = dynamic(() => import("./Course200HourVarkalaEnglish"));
export const Course300HourVarkalaEnglishLazy = dynamic(() => import("./Course300HourVarkalaEnglish"));
