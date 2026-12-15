"use client";

import dynamic from "next/dynamic";

const TimelineWorld = dynamic(() => import("./TimelineWorld"), { ssr: false });

export default TimelineWorld;
