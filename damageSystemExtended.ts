/**
 * Extended Historical Damage System for Ancient Egyptian Buildings
 * Extends damage accumulation through Roman Period to Modern times
 */

import { BuildingInstance } from './types';
import { ExtendedEra } from './constantsExtended';

export interface ExtendedDamageEvent {
    id: string;
    buildingId: string;
    year: number;
    era: ExtendedEra;
    damageType: DamageType;
    severity: number; // 0-1, where 1 is complete destruction
    cause: string;
    description: string;
    affectedParts: string[];
}

export type DamageType = 
    | 'stone_removal' 
    | 'treasure_hunting'
    | 'earthquake' 
    | 'flood_damage'
    | 'wind_erosion'
    | 'sand_burial'
    | 'human_settlement'
    | 'quarrying'
    | 'religious_destruction'
    | 'warfare'
    | 'neglect'
    | 'industrial_damage'
    | 'tourism_wear'
    | 'urban_expansion'
    | 'climate_change';

/**
 * Extended damage causes covering all historical periods to 20th century
 */
const EXTENDED_DAMAGE_CAUSES = {
    stone_removal: {
        causes: [
            "Local villagers removed limestone blocks to build houses",
            "Coptic Christians extracted stones for monastery construction", 
            "Cairo builders quarried dressed stone for new construction",
            "Shepherds took blocks to build animal pens",
            "Farmers used stones to reinforce irrigation channels",
            "Medieval builders took stones for fortress construction",
            "Ottoman builders used ancient stones for mosques",
            "Modern contractors removed stones for nearby construction"
        ],
        timeRanges: {
            "Old Kingdom": { probability: 0.1, yearRange: [-2686, -2181] },
            "New Kingdom": { probability: 0.3, yearRange: [-1550, -1077] },
            "Ptolemaic Period": { probability: 0.6, yearRange: [-332, -30] },
            "Roman Period": { probability: 0.7, yearRange: [-30, 641] },
            "Islamic Period": { probability: 0.8, yearRange: [641, 1517] },
            "Ottoman Period": { probability: 0.6, yearRange: [1517, 1805] },
            "Modern Period": { probability: 0.4, yearRange: [1805, 2000] }
        },
        affectedParts: ["outer casing", "corner blocks", "lower courses", "entrance blocks"],
        severityRange: [0.05, 0.3]
    },
    
    treasure_hunting: {
        causes: [
            "Arab treasure hunters dug tunnels seeking burial goods",
            "European collectors removed artifacts and architectural elements",
            "Local grave robbers damaged chambers seeking gold",
            "Foreign archaeologists removed decorative elements",
            "Antiquities dealers stripped valuable reliefs",
            "Colonial collectors took portable artifacts",
            "Early tourists chipped off souvenir pieces",
            "Modern looters damaged structures seeking artifacts"
        ],
        timeRanges: {
            "Old Kingdom": { probability: 0.2, yearRange: [-2686, -2181] },
            "New Kingdom": { probability: 0.4, yearRange: [-1550, -1077] },
            "Ptolemaic Period": { probability: 0.7, yearRange: [-332, -30] },
            "Roman Period": { probability: 0.8, yearRange: [-30, 641] },
            "Islamic Period": { probability: 0.9, yearRange: [641, 1517] },
            "Ottoman Period": { probability: 0.8, yearRange: [1517, 1805] },
            "Modern Period": { probability: 0.3, yearRange: [1805, 2000] }
        },
        affectedParts: ["burial chamber", "relief carvings", "doorways", "interior walls"],
        severityRange: [0.1, 0.4]
    },

    warfare: {
        causes: [
            "Persian invasion damaged structures during conquest",
            "Greek artillery damaged walls during Ptolemaic conflicts", 
            "Roman siege engines caused structural damage",
            "Arab conquest resulted in defensive modifications",
            "Crusader attacks damaged religious sites",
            "Mamluk conflicts caused artillery damage",
            "Ottoman siege cannon damaged ancient walls",
            "Napoleon's artillery used pyramids for target practice",
            "World War II bombing damaged nearby structures"
        ],
        timeRanges: {
            "Old Kingdom": { probability: 0.05, yearRange: [-2686, -2181] },
            "New Kingdom": { probability: 0.1, yearRange: [-1550, -1077] },
            "Ptolemaic Period": { probability: 0.2, yearRange: [-332, -30] },
            "Roman Period": { probability: 0.3, yearRange: [-30, 641] },
            "Islamic Period": { probability: 0.4, yearRange: [641, 1517] },
            "Ottoman Period": { probability: 0.3, yearRange: [1517, 1805] },
            "Modern Period": { probability: 0.2, yearRange: [1805, 2000] }
        },
        affectedParts: ["outer walls", "upper levels", "corner sections"],
        severityRange: [0.2, 0.6]
    },

    industrial_damage: {
        causes: [
            "Railroad construction damaged foundations with vibrations",
            "Quarry blasting cracked ancient stonework",
            "Cement factory emissions caused chemical erosion",
            "Heavy machinery traffic damaged access areas",
            "Modern construction nearby caused foundation settling"
        ],
        timeRanges: {
            "Old Kingdom": { probability: 0.0, yearRange: [-2686, -2181] },
            "New Kingdom": { probability: 0.0, yearRange: [-1550, -1077] },
            "Ptolemaic Period": { probability: 0.0, yearRange: [-332, -30] },
            "Roman Period": { probability: 0.0, yearRange: [-30, 641] },
            "Islamic Period": { probability: 0.0, yearRange: [641, 1517] },
            "Ottoman Period": { probability: 0.1, yearRange: [1517, 1805] },
            "Modern Period": { probability: 0.7, yearRange: [1805, 2000] }
        },
        affectedParts: ["foundation", "structural joints", "surface details"],
        severityRange: [0.1, 0.4]
    },

    tourism_wear: {
        causes: [
            "Millions of visitors caused foot traffic erosion",
            "Climbing on structures damaged stone surfaces",
            "Photography flash damaged painted surfaces",
            "Graffiti carved into ancient stones",
            "Souvenir hunters chipped off small pieces"
        ],
        timeRanges: {
            "Old Kingdom": { probability: 0.0, yearRange: [-2686, -2181] },
            "New Kingdom": { probability: 0.0, yearRange: [-1550, -1077] },
            "Ptolemaic Period": { probability: 0.0, yearRange: [-332, -30] },
            "Roman Period": { probability: 0.1, yearRange: [-30, 641] },
            "Islamic Period": { probability: 0.1, yearRange: [641, 1517] },
            "Ottoman Period": { probability: 0.3, yearRange: [1517, 1805] },
            "Modern Period": { probability: 0.8, yearRange: [1805, 2000] }
        },
        affectedParts: ["accessible surfaces", "entrance areas", "climbing points"],
        severityRange: [0.05, 0.2]
    },

    wind_erosion: {
        causes: [
            "Desert sandstorms gradually abraded surface details",
            "Seasonal khamsin winds accelerated stone weathering",
            "Changed wind patterns due to landscape modifications",
            "Increased erosion from modern climate patterns"
        ],
        timeRanges: {
            "Old Kingdom": { probability: 0.8, yearRange: [-2686, -2181] },
            "New Kingdom": { probability: 0.9, yearRange: [-1550, -1077] },
            "Ptolemaic Period": { probability: 0.95, yearRange: [-332, -30] },
            "Roman Period": { probability: 0.95, yearRange: [-30, 641] },
            "Islamic Period": { probability: 0.95, yearRange: [641, 1517] },
            "Ottoman Period": { probability: 0.95, yearRange: [1517, 1805] },
            "Modern Period": { probability: 0.98, yearRange: [1805, 2000] }
        },
        affectedParts: ["surface details", "inscriptions", "weathered faces"],
        severityRange: [0.02, 0.1]
    }
};

/**
 * Era progression mapping for damage accumulation
 */
const ERA_PROGRESSION: ExtendedEra[] = [
    "Old Kingdom",
    "New Kingdom", 
    "Ptolemaic Period",
    "Roman Period",
    "Islamic Period",
    "Ottoman Period",
    "Modern Period"
];

/**
 * Calculate cumulative damage for a building at a specific era
 */
export function calculateCumulativeDamage(buildingId: string, currentEra: ExtendedEra): number {
    const currentEraIndex = ERA_PROGRESSION.indexOf(currentEra);
    let totalDamage = 0;
    
    // Sum damage from all eras up to current era
    for (let i = 0; i <= currentEraIndex; i++) {
        const era = ERA_PROGRESSION[i];
        totalDamage += generateEraDamage(buildingId, era);
    }
    
    return Math.min(totalDamage, 0.9); // Cap at 90% to keep structures recognizable
}

/**
 * Generate damage events for a building in a specific era
 */
function generateEraDamage(buildingId: string, era: ExtendedEra): number {
    let eraDamage = 0;
    
    // Use building ID as seed for consistent random generation
    const seed = hashCode(buildingId + era);
    const random = seededRandom(seed);
    
    Object.entries(EXTENDED_DAMAGE_CAUSES).forEach(([damageType, config]) => {
        const timeConfig = config.timeRanges[era];
        if (timeConfig && random() < timeConfig.probability) {
            const severity = config.severityRange[0] + 
                (config.severityRange[1] - config.severityRange[0]) * random();
            eraDamage += severity * 0.3; // Scale down individual damage contributions
        }
    });
    
    return eraDamage;
}

/**
 * Generate specific damage events for display
 */
export function generateDamageEvents(buildingId: string, currentEra: ExtendedEra): ExtendedDamageEvent[] {
    const events: ExtendedDamageEvent[] = [];
    const currentEraIndex = ERA_PROGRESSION.indexOf(currentEra);
    
    // Generate events for all eras up to current
    for (let i = 0; i <= currentEraIndex; i++) {
        const era = ERA_PROGRESSION[i];
        const seed = hashCode(buildingId + era);
        const random = seededRandom(seed);
        
        Object.entries(EXTENDED_DAMAGE_CAUSES).forEach(([damageType, config]) => {
            const timeConfig = config.timeRanges[era];
            if (timeConfig && random() < timeConfig.probability) {
                const causeIndex = Math.floor(random() * config.causes.length);
                const cause = config.causes[causeIndex];
                
                const year = Math.floor(
                    timeConfig.yearRange[0] + 
                    (timeConfig.yearRange[1] - timeConfig.yearRange[0]) * random()
                );
                
                const severity = config.severityRange[0] + 
                    (config.severityRange[1] - config.severityRange[0]) * random();
                    
                const affectedPart = config.affectedParts[
                    Math.floor(random() * config.affectedParts.length)
                ];
                
                events.push({
                    id: `${buildingId}-${era}-${damageType}`,
                    buildingId,
                    year,
                    era,
                    damageType: damageType as DamageType,
                    severity,
                    cause,
                    description: `${cause} affecting the ${affectedPart}`,
                    affectedParts: [affectedPart]
                });
            }
        });
    }
    
    return events.sort((a, b) => a.year - b.year);
}

// Utility functions
function hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash);
}

function seededRandom(seed: number) {
    let value = seed;
    return () => {
        value = (value * 9301 + 49297) % 233280;
        return value / 233280;
    };
}

/**
 * Enhanced damage system with extended timeline support
 */
export const extendedDamageSystem = {
    calculateCumulativeDamage,
    generateDamageEvents,
    ERA_PROGRESSION
};