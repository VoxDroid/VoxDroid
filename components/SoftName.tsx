import { Fragment } from "react";
import { nameParts } from "@/lib/format";

/** A project name that may wrap between its words (Kemono|Downloader, Task-|Tracker-|Pro), never inside one. */
export function SoftName({ name }: { name: string }) {
  return nameParts(name).map((part, i) => (
    <Fragment key={i}>
      {i > 0 ? <wbr /> : null}
      {part}
    </Fragment>
  ));
}
