import { Droplets, Grid3x3, Layers, Leaf, Scissors, Shrub, Wind } from 'lucide-react';

/** Icons named by services[].icon. Explicit imports keep the bundle small. */
export const serviceIcons = { Droplets, Grid3x3, Layers, Scissors, Shrub, Wind };
export const serviceIcon = (name) => serviceIcons[name] || Leaf;
