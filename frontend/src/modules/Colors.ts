import { createContext, useContext, type Context, type CSSProperties } from "react";
import tinycolor2 from "tinycolor2";

/**
 * This is pretty complicated, but it seems like the only way to get the styles from the spec  
 * It doesn't seem to be doable from just CSS
 * Pretty easy to use once you get used to it
 * 
 * Check up on if this is possible to do with CSS again  
 * The wireframes may have to make sacrifices
 */

/** A way to look up palattes by color */
const palatteLookup: Map<string, Palatte> = new Map();

/**
 * A color palatte
 */
class Palatte {
    /** The palatte definition (colors in it) */
    private def: string[];
    /** Backmap for color indices */
    private lookup: Map<string, number>;
    /** The root color of the palatte */
    private _root: number;

    /**
     * @param def The colors in the palatte
     * @param root The root color of the palatte
     */
    constructor(def: string[], root: number) {
        // Update the palatte by color lookup table
        for(const color of def) {
            palatteLookup.set(color, this);
        }

        this._root = root;
        this.def = def;
        this.lookup = new Map();

        // Build the color index backmap
        for(let i = 0; i < def.length; i++) {
            this.lookup.set(def[i], i);
        }
    }

    /**
     * The root color of the palatte
     */
    public get root(): string {
        return this.def[this._root];
    }

    /**
     * Returns the lightest color of the palatte
     * @param _value For consistency
     */
    public Lightest(_value: string | undefined = undefined): string {
        return this.def[0];
    }

    /**
     * Returns a lighter color in the palatte than the one specified
     * @param value [=root] The color to start at
     * @param factor [=0.5] About how much lighter should the result be from the source
     * @returns The lighter color
     */
    public Lighter(value: string | undefined = undefined, factor: number = 0.5): string {
        if(value == null) value = this.root;
        const index = this.lookup.get(value);
        if(index == null) return value;
        if(index === 0) return value;
        return this.def[Math.round(index * factor)];
    }

    /**
     * Returns the next lightest color in the palatte from the one specified
     * @param value [=root] The color to start at
     */
    public Light(value: string | undefined = undefined): string {
        if(value == null) value = this.root;
        const index = this.lookup.get(value);
        if(index == null) return value;
        if(index === 0) return value;
        return this.def[index - 1];
    }

    /**
     * Is some color present in the palatte?
     */
    public Has(value: string): boolean {
        return this.lookup.has(value);
    }

    /**
     * Returns the next darkest color in the palatte from the one specified
     * @param value [=root] The color to start at
     */
    public Dark(value: string | undefined = undefined): string {
        if(value == null) value = this.root;
        const index = this.lookup.get(value);
        if(index == null) return value;
        if(index === this.def.length - 1) return value;
        return this.def[index + 1];
    }

    /**
     * Returns a darker color in the palatte than the one specified
     * @param value [=root] The color to start at
     * @param factor [=0.5] About how much darker should the result be from the source
     * @returns The darker color
     */
    public Darker(value: string | undefined = undefined, factor: number = 0.5): string {
        if(value == null) value = this.root;
        const index = this.lookup.get(value);
        if(index == null) return value;
        if(index === this.def.length - 1) return value;
        return this.def[index + Math.round((this.def.length - 1 - index) * factor)];
    }

    /**
     * Returns the darkest color of the palatte
     * @param _value For consistency
     */
    public Darkest(_value: string | undefined = undefined): string {
        return this.def[this.def.length - 1];
    }
}

const primaryPalatte = new Palatte([
    "var(--primary50)",
    "var(--primary75)",
    "var(--primary100)",
    "var(--primary200)",
    "var(--primary)",
    "var(--primary400)",
    "var(--primary500)"
], 4);

const secondaryPalatte = new Palatte([
    "var(--secondary50)",
    "var(--secondary75)",
    "var(--secondary)",
    "var(--secondary200)",
    "var(--secondary300)",
    "var(--secondary400)",
    "var(--secondary500)"
], 2);

const neutralPalatte = new Palatte([
    "var(--neutral50)",
    "var(--neutral75)",
    "var(--neutral)",
    "var(--neutral200)",
    "var(--neutral300)",
    "var(--neutral400)",
    "var(--neutral500)"
], 2);

const successPalatte = new Palatte([
    "var(--success50)",
    "var(--success75)",
    "var(--success100)",
    "var(--success)",
    "var(--success300)",
    "var(--success400)",
    "var(--success500)"
], 3);

const errorPalatte = new Palatte([
    "var(--error50)",
    "var(--error75)",
    "var(--error100)",
    "var(--error200)",
    "var(--error)",
    "var(--error400)",
    "var(--error500)"
], 4);

function FindPalatte(value: string): Palatte {
    const palatte = palatteLookup.get(value);
    return palatte ?? neutralPalatte;
}

const light = "white";
const dark = "black";

function TextColor(source: CSSProperties["color"]): CSSProperties["color"] {
    const {r, g, b} = tinycolor2(source).toRgb();
    return (r * 0.299 + g * 0.587 + b * 0.114) > 186 ? dark : light;
}

interface IColorsInternal {
    /** Primary colors for the application */
    primaryPalatte  : Palatte,
    /** Secondary colors for the application */
    secondaryPalatte: Palatte,
    /** Neutral colors (greys) */
    neutralPalatte  : Palatte,
    /** Success colors (greens) */
    successPalatte  : Palatte,
    /** Error colors (reds) */
    errorPalatte    : Palatte,
    /** The primary color for the application */
    primary         : Palatte["root"],
    /** The secondary color for the application */
    secondary       : Palatte["root"],
    /** A neutral grey */
    neutral         : Palatte["root"],
    /** The success color */
    success         : Palatte["root"],
    /** The error color */
    error           : Palatte["root"],
    /** White */
    light           : typeof light,
    /** Black */
    dark            : typeof dark,
    /** Find a palatte given a color */
    FindPalatte     : typeof FindPalatte,
    /** Find constrasting text color given a background color */
    TextColor       : typeof TextColor
}

/** The public colors object */
const colors: Readonly<IColorsInternal> = Object.freeze({
    primaryPalatte,
    secondaryPalatte,
    neutralPalatte,
    successPalatte,
    errorPalatte,
    primary  : primaryPalatte.root,
    secondary: secondaryPalatte.root,
    neutral  : neutralPalatte.root,
    success  : successPalatte.root,
    error    : errorPalatte.root,
    light,
    dark,
    FindPalatte,
    TextColor
});

/** The public color type */
export type IColors = typeof colors;

/**
 * The color context object
 */
const ColorContext: Context<IColors> = createContext(colors);

/**
 * Hook to use dynamic colors
 */
export function useColors(): typeof colors {
    return useContext(ColorContext);
}