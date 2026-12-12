import {
  LuSunDim,
  LuSun,
  LuPanelsTopLeft,
  LuSearch,
  LuMic,
  LuMoon,
  LuRewind,
  LuPlay,
  LuPause,
  LuFastForward,
  LuVolumeX,
  LuVolume1,
  LuVolume2,
  LuCircle,
  LuGlobe,
  LuChevronUp,
  LuOption,
  LuCommand,
} from "react-icons/lu";

import {
  BsCaretLeftFill,
  BsCaretRightFill,
  BsCaretUpFill,
  BsCaretDownFill,
} from "react-icons/bs";

export const iconMap = {
  LuSunDim,
  LuSun,
  LuPanelsTopLeft,
  LuSearch,
  LuMic,
  LuMoon,
  LuRewind,
  LuPlay,
  LuFastForward,
  LuVolumeX,
  LuVolume1,
  LuVolume2,
  LuCircle,
  LuGlobe,
  LuChevronUp,
  LuOption,
  LuCommand,
  BsCaretLeftFill,
  BsCaretRightFill,
  BsCaretUpFill,
  BsCaretDownFill,

  // Custom combined icon for F8
  PlayPause: () => (
    <div className="flex items-center">
      <LuPlay />
      <LuPause />
    </div>
  ),

  // Custom combined icon for navigation keys
  UpDown: () => (
    <div className="flex flex-col items-center">
      <BsCaretUpFill />
      <BsCaretDownFill />
    </div>
  ),
};