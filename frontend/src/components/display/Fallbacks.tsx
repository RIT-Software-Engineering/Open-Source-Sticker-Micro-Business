import "./Fallbacks.css";
import { useEffect, useState, type HTMLAttributes, type ReactElement } from "react";
import type { ISupportsChildren, TypeSplat } from "../../modules/Types";

type _ILoadingFallbackProps = {
    constant?: boolean | undefined;
    ellipsis?: string  | undefined;
} & ISupportsChildren<string>

export type ILoadingFallbackProps = TypeSplat<
    HTMLAttributes<HTMLDivElement>,
    _ILoadingFallbackProps
>;

/**
 * Basic loading fallback (yes the rerenders aren't great; it's simple)
 * @param props 
 * @returns 
 */
export function LoadingFallback(props: ILoadingFallbackProps): ReactElement {
    const {constant} = props;
    const ellipsis = props.ellipsis ?? "...";
    const children = props.children ?? "Loading";

    const [value, setValue] = useState<number>(ellipsis.length);

    useEffect(() => {setValue(ellipsis.length)}, [ellipsis]);

    if(constant != true) {
        setTimeout(() => setValue((value + 1) % (ellipsis.length + 1)), 1000);
    }
    
    return <div
        {...props}
        className={"loading-fallback " + (props.className ?? "")}
        children={children + ellipsis.slice(0, value)}
    />
}