import "./Collection.css";
import { useMemo, type ReactElement } from "react";
import type { ICategory } from "../../modules/data/Category";
import type { ISticker } from "../../modules/data/Sticker";
import { useColors } from "../../modules/Colors";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import Button from "../../components/control/Button";
import useText, { TemplateText } from "../../modules/Text";
import StickerCard from "./StickerCard";
import type { StateRef } from "../../Types";

export interface ICollectionProps {
    /** The collection to display */
    collection      : ICategory;
    /** All of the stickers in the library */
    stickers        : ISticker[];
    /** Should the user not be allowed to edit this collection (all stickers) */
    disallowEdit?   : boolean;
    /** What to do when a sticker is added */
    onAddSticker?   : ((sticker: ISticker, quantity?: number) => unknown) | undefined;
    /** What to do when a sticker is edited (does not show if not passed) */
    onEditSticker?  : StateRef<ISticker> | undefined;
    /** What to do when a sticker is deleted (does not show if not passed) */
    onDeleteSticker?: StateRef<ISticker> | undefined;
}

/**
 * A collection of stickers
 */
export default function Collection({collection, stickers: allStickers, disallowEdit, onAddSticker, onEditSticker, onDeleteSticker}: ICollectionProps): ReactElement {
    const text = useText();
    const colors = useColors();

    const ownedStickers = useMemo(() => allStickers.filter(sticker => collection.stickers.includes(sticker.id)), [collection, allStickers]);

    return <div className="library-section-container">
        <div className="library-section-header" style={{backgroundColor: colors.primaryPalatte.Light(colors.primaryPalatte.Light())}}>
            {!disallowEdit
                ? <Button className="library-section-edit" size="tiny" color={colors.primary}>{text.generic.edit}</Button>
                : <div className="library-section-noedit">a</div>
            }
            <div className="library-section-name">
                <h3>{collection.name}</h3>
            </div>

            <div>{TemplateText(text.library.collections.stickerCount, ownedStickers.length.toString())}</div>
            {!disallowEdit
                ? <FontAwesomeIcon className="library-section-move" icon={faBars}/>
                : undefined
            }
        </div>

        <div className="library-section-body">
            {ownedStickers.map(sticker => <StickerCard
                key={sticker.id}
                sticker={sticker}
                onAddSticker={onAddSticker}
                onEditSticker={onEditSticker}
                onDeleteSticker={onDeleteSticker}
            />)}
        </div>
    </div>
}