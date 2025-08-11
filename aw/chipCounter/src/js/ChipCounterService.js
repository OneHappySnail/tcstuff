'use strict';

/**
 * @file Chip counter service
 * @description
 * This module implements the render function for the ChipCounter component.
 *
 * @module ChipCounterService
 * @author OneHappySnail
 */

import logger from 'js/logger';
import AwChip from 'viewmodel/AwChipViewModel';

/**
 * Safe getter for the value count.
 * This avoids crashing the chip should the property defined in data
 * not be available on the current xrt VMO.
 * @param {object} subPanelContext - The subPanelContext.
 * @param {string} propertyName - The name of the property to get the length from.
 * @returns {number} The count or 0 if the property does not exist on target VMO.
 */
function getCountSafe(subPanelContext, propertyName) {
    try {
        const count = subPanelContext.xrtState.xrtVMO.props[propertyName].value.length;
        return count;
    } catch (err) {
        logger.error(err.message);
        return 0;
    }
}

/**
 * Render function for ChipCounter.
 * @param {object} props - React props
 * @return {JSX.Element} The React component.
 */
export function renderFunction({ viewModel: { i18n, subPanelContext, data } }) {
    const count = getCountSafe(subPanelContext, data.propertyName);
    const chipLabel = data.withLabel ? `${i18n.chipLabel} ${count}` : `${count}`;
    const chipConfig = {
        chipType: "STATIC",
        labelDisplayName: chipLabel,
        labelInternalName: chipLabel,
    };
    return <AwChip chip={chipConfig} buttonType="base" />;
 }

