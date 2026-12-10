// Temporary shim: @raycast/api 2.15.0 on npm doesn't ship Widget types yet, but the Raycast app
// provides it at runtime. Minimal subset per https://developers.raycast.com/api-reference/widget.
// Delete once the published types include Widget.
import type { ReactElement, ReactNode } from "react";
import type { Image } from "@raycast/api";

declare module "@raycast/api" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  export namespace Widget {
    type Text = string | { value: string; color?: string };
    interface Accessory {
      text?: Text;
      icon?: Image.ImageLike;
      tooltip?: string;
    }
    interface ListProps {
      isLoading: boolean;
      layout?: "tiles" | "rows";
      actions?: ReactElement;
      children?: ReactNode;
    }
    interface ListItemProps {
      id?: string;
      title: string;
      subtitle?: Text;
      icon?: Image.ImageLike;
      accessories?: Accessory[];
      actions?: ReactElement;
    }
    interface EmptyStateProps {
      title?: string;
      subtitle?: string;
      icon?: Image.ImageLike;
    }
  }
  export const Widget: {
    List: ((props: Widget.ListProps) => ReactElement) & {
      Item: (props: Widget.ListItemProps) => ReactElement;
      Layout: { Tiles: "tiles"; Rows: "rows" };
    };
    EmptyState: (props: Widget.EmptyStateProps) => ReactElement;
  };
}
