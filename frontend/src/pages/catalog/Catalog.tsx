import "./catalog.css";
import { useCallback, useMemo, useReducer, useState, type ReactElement } from "react";
import { type ILocalSticker, type ISticker } from "../../modules/data/Sticker";
import { useColors } from "../../modules/Colors";
import Button from "../../components/control/Button";
import type { ICategory } from "../../modules/data/Category";
import useText from "../../modules/Text";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import Collection from "./Collection";
import { useAsync, useIsMobile } from "../../modules/Hooks";
import Search from "../../components/control/Search";
import AddSticker from "./AddSticker";
import { useServer } from "../../modules/server/Server";
import { LoadingFallback } from "../../components/display/Fallbacks";

interface ICatalogContentsProps {
    /** Is this live (can you not edit) */
    live         : boolean;
    /** What to do when requesting to add a sticker, do not pass to not show the button */
    onAddSticker?: ((sticker: ISticker, quantity?: number) => unknown) | undefined;
}

export type ICatalogProps = {
    /** The title of the page */
    title        : string;
    /** The description of the page */
    desc         : string;
} & ICatalogContentsProps;

function Contents({live, onAddSticker}: ICatalogContentsProps): ReactElement {
    const server = useServer();
    const stickers = useAsync<ISticker[] | null>(server.stickers.Get);
    const collections = useAsync<ICategory[] | null>(server.categories.Get);

    const text = useText();

    /**
     * How to edit a sticker (note that both of these are using directive resets when they should be local-first/dep resets TODO)
     */
    const OnEditSticker = useCallback(async (data: ISticker) => {
        await server.stickers.byId.Put(data.id, data);
        stickers.Reset();
    }, []);

    /**
     * How to delete a sticker (note that both of these are using directive resets when they should be local-first/dep resets TODO)
     */
    const OnDeleteSticker = useCallback(async (data: ISticker) => {
        await server.stickers.byId.Delete(data.id);
        stickers.Reset();
    }, []);

    const allStickers: ICategory = useMemo(() => ({
        id: -1,
        name: text.library.collections.allStickers,
        stickers: stickers.current?.map(sticker => sticker.id) ?? []
    }), [stickers, stickers.current?.length ?? 0]);

    return stickers.current != null
        ? <div className="catalog-content">
            <Collection
                collection={allStickers}
                stickers={stickers.current}
                disallowEdit
                onAddSticker={live ? onAddSticker : undefined}
                onEditSticker={!live ? OnEditSticker : undefined}
                onDeleteSticker={!live ? OnDeleteSticker : undefined}
            />
            {collections.current?.map(collection => <Collection
                key={collection.id}
                collection={collection}
                stickers={stickers.current!}
                disallowEdit={live}
                onAddSticker={live ? onAddSticker : undefined}
                onEditSticker={!live ? OnEditSticker : undefined}
                onDeleteSticker={!live ? OnDeleteSticker : undefined}
            />) ?? <LoadingFallback>{text.catalog.loading.categories}</LoadingFallback>}
        </div> : <LoadingFallback>{text.catalog.loading.stickers}</LoadingFallback>
}

/**
 * The admin's sticker library
 */
export default function Catalog({live, title, desc, onAddSticker}: ICatalogProps): ReactElement {
    const text = useText();
    const colors = useColors();
    const isMobile = useIsMobile();

    const [addingSticker, setAddingSticker] = useState<boolean>(false);
    const [addStickerKey, updateAddStickerKey] = useReducer(_ => Math.random(), 0);

    const OnUploadSticker = useCallback((sticker: ILocalSticker) => {
        updateAddStickerKey();
        setAddingSticker(false);
        sticker;
    }, [updateAddStickerKey, setAddingSticker]);

    return <div className="scrollable">
        <div className="catalog-container">
            <div className="catalog-header">
                <div className="catalog-about">
                    <h2>{title}</h2>
                    <div className="catalog-description" style={{color: colors.neutralPalatte.Darkest()}}>{desc}</div>
                </div>

                {!live
                    ? <div className="catalog-control-positioner">
                        <div className="catalog-control-shaper" style={{flexDirection: isMobile ? "column" : "row"}}>
                            <Button size="medium" color={colors.primary} className="catalog-control" onClick={() => setAddingSticker(true)}>
                                <FontAwesomeIcon icon={faPlus} className="catalog-control-add-icon"/>
                                <div>{text.library.newSticker}</div>
                            </Button>
                            <Button size="medium" color={colors.primary} className="catalog-control">
                                <FontAwesomeIcon icon={faPlus} className="catalog-control-add-icon"/>
                                <div>{text.library.newCollection}</div>
                            </Button>
                        </div>
                    </div> : undefined
                }
            </div>

            <Search/>

            <Contents live={live} onAddSticker={onAddSticker}/>
        </div>

        <AddSticker
            key={addStickerKey}
            open={addingSticker}
            onCancel={() => {setAddingSticker(false); updateAddStickerKey();}}
            onSubmit={OnUploadSticker}
        />
    </div>
}