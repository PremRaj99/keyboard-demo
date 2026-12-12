'use client';
import { cn } from "cn";
import { keyboard } from "./key";
import { iconMap } from "./icon-map";
import { useSound } from 'react-sounds';

export default function page() {
  const { play } = useSound('ui/button_medium', { volume: 1 });
  return (
    <div className="w-full h-full bg-neutral-600 flex items-center justify-center">
      <div className="text-black bg-neutral-200 border grid grid-cols-58 gap-2 p-2 rounded-3xl">
        {keyboard.map((key) => {
          const Icon = iconMap[key.symbol as keyof typeof iconMap];
          const id = key.id;
          return (
            <div
              key={id}
              className={cn(
                "bg-neutral-100 text-[10px] rounded-lg p-2 col-span-4 aspect-square cursor-pointer text-center",
                "shadow-[0px_0.5px_3px_0px_rgb(45_45_45/0.7),inset_0px_2px_0px_rgba(256,256,256)] active:bg-[#f4f2f2] active:shadow-[0px_0px_3px_0px_rgb(0_0_0/0.7),0px_3px_0px_0px_rgb(256_256_256/0.4)] active:scale-98 transition-all duration-50",
                "flex flex-col items-center gap-2 justify-center",
                ["esc", "Delete", "Tab"].includes(id) &&
                  "col-span-6 aspect-auto",
                ["CapsLock", "Return"].includes(id) && "col-span-7 aspect-auto",
                id === "Shift" && "col-span-9 aspect-auto",
                id === "Command" && "col-span-5 aspect-auto",
                id === "Space" && "col-span-20 aspect-auto",
                id === "esc" && "rounded-tl-3xl",
                id === "Back" && "rounded-tr-3xl",
                id === "Fn" && "rounded-bl-3xl",
                id === "Right" && "rounded-br-3xl",
              )}
              onClick={() => play()}
            >
              {key.symbol && (
                <span className="key-symbol select-none">
                  {Icon ? <Icon /> : key.symbol}
                </span>
              )}
              {key.text && <span className="key-text select-none">{key.text}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
