
import { serviceDictionary } from "akanjs/dictionary";

import type { ZxczxczxcEndpoint } from "./zxczxczxc.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<ZxczxczxcEndpoint>((fn) => ({}))
  .translate({});
