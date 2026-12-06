import "./StickerCard.css";
import { useState, type ReactElement } from "react";
import type { ISticker } from "../../modules/data/Sticker";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsis, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useColors } from "../../modules/Colors";
import { trimDecimalRe } from "../../modules/Regex";
import Button from "../../components/control/Button";
import useText from "../../modules/Text";
import type { StateRef } from "../../Types";
import { faEdit } from "@fortawesome/free-regular-svg-icons";
import AddSticker from "./AddSticker";

export interface IStickerCardProps {
    /** The sticker to display on the card */
    sticker         : ISticker;
    /** What to do when a sticker is added, does not display an add sticker button if not passed */
    onAddSticker?   : ((sticker: ISticker, quantity?: number) => unknown) | undefined;
    /** What to do when a sticker is edited (does not show if not passed) */
    onEditSticker?  : StateRef<ISticker> | undefined;
    /** What to do when a sticker is deleted (does not show if not passed) */
    onDeleteSticker?: StateRef<ISticker> | undefined;
}

/**
 * A small card displaying a sticker
 */
export default function StickerCard({sticker, onAddSticker, onEditSticker, onDeleteSticker}: IStickerCardProps): ReactElement {
    const text = useText();
    const colors = useColors();

    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [controlsOpen, setControlsOpen] = useState<boolean>(false);

    const stickerPhysicalSize = `${sticker.physicalWidth.toFixed(2).replace(trimDecimalRe, "")}" x ${sticker.physicalHeight.toFixed(2).replace(trimDecimalRe, "")}"`;

    return <div className="sticker-card-container" /*onMouseLeave={() => {if(isEditing) setIsEditing(false)}}*/>
        <img src={sticker.designPath} className="sticker-card-image" style={{backgroundColor: colors.neutralPalatte.Lightest()}}/>
        
        <div className="sticker-card-body" style={{borderColor: colors.neutralPalatte.Lightest()}}>
            <div className="sticker-card-body-header">
                <div className="sticker-card-title">
                    {sticker.name}
                </div>

                {onEditSticker != null || onDeleteSticker != null
                    ? <Button size="none" className="sticker-card-control" onClick={() => setControlsOpen(!controlsOpen)}>
                        <FontAwesomeIcon icon={faEllipsis}/>
                    </Button> : <></>
                }
            </div>

            {controlsOpen
                ? <div className="vbox sticker-card-edit-container">
                    <Button color={colors.secondary} size="small" onClick={() => setIsEditing(true)}>
                        <FontAwesomeIcon icon={faEdit} className="sticker-card-control-icon"/>
                        {text.generic.edit}
                    </Button>
                    <Button color={colors.error} size="small">
                        <FontAwesomeIcon icon={faTrash} className="sticker-card-control-icon"/>
                        {text.generic.delete}
                    </Button>
                </div> : <>
                    <div className="sticker-card-description" style={{color: colors.neutralPalatte.Darkest()}}>
                        {sticker.description}
                        <div style={{height: 2.5}}/>
                        {stickerPhysicalSize}
                    </div>

                    {onAddSticker != null
                        ? <div className="sticker-card-add-container">
                            <Button color={colors.primary} size="small" className="sticker-card-add" onClick={() => onAddSticker(sticker, 1)}>
                                <FontAwesomeIcon icon={faPlus} className="sticker-card-control-icon"/>
                                {text.store.add}
                            </Button>
                        </div> : <></>
                    }
                </>
            }
        </div>

        <AddSticker
            deft={sticker}
            open={isEditing}
            onCancel={() => setIsEditing(false)}
            onSubmit={() => {}}
            submitText={text.generic.update}
        />
    </div>
}