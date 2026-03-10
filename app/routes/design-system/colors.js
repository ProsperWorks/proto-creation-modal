import Route from '@ember/routing/route';
import { htmlSafe } from '@ember/template';

const sw = (name, hex) => ({ name, hex, style: htmlSafe(`background-color: ${hex};`) });

export default class DesignSystemColorsRoute extends Route {
  model() {
    // ── Light theme scales ──────────────────────────────────────────────────

    const grape = [
      sw('$grape-0', '#f9f8fb'),
      sw('$grape-1', '#f5f3f8'),
      sw('$grape-2', '#efecf3'),
      sw('$grape-3', '#e4dfeb'),
      sw('$grape-4', '#cbc1d8'),
      sw('$grape-5', '#9d8ab5'),
      sw('$grape-6', '#2d1361'),
      sw('$grapePurple', '#3b166a'),
    ];

    const namedBrand = [
      sw('$azaleaPink', '#e24272'),
      sw('$navigationPurple', '#320e4d'),
    ];

    const neutral = [
      sw('$white', '#ffffff'),
      sw('$grey-0', '#fafafa'),
      sw('$grey-1', '#f8f8f9'),
      sw('$grey-2', '#f6f6f6'),
      sw('$grey-3', '#f1f1f1'),
      sw('$grey-4', '#e3e2e2'),
      sw('$grey-5', '#bfbec2'),
      sw('$black-1', '#918d97'),
      sw('$black-2', '#5f5965'),
      sw('$black-3', '#19092f'),
    ];

    const indigo = [
      sw('$indigo-0', '#dee3ff'),
      sw('$indigo-1', '#b6c2fc'),
      sw('$indigo-2', '#8fa0f5'),
      sw('$indigo-3', '#6d82ec'),
      sw('$indigo-4', '#5269de'),
      sw('$indigo-5', '#3c54cb'),
      sw('$indigo-6', '#2b41b2'),
      sw('$indigo-7', '#1e3192'),
      sw('$indigo-8', '#14236e'),
      sw('$indigo-9', '#0c1647'),
    ];

    const purple = [
      sw('$purple-0', '#f1dfff'),
      sw('$purple-1', '#e4c6fb'),
      sw('$purple-2', '#d5adf5'),
      sw('$purple-3', '#c695eb'),
      sw('$purple-4', '#b57fdc'),
      sw('$purple-5', '#a16bc9'),
      sw('$purple-6', '#8a58ae'),
      sw('$purple-7', '#6f448e'),
      sw('$purple-8', '#503068'),
      sw('$purple-9', '#311d40'),
    ];

    const pink = [
      sw('$pink-0', '#ffebef'),
      sw('$pink-1', '#ffc1d0'),
      sw('$pink-2', '#ff99b2'),
      sw('$pink-3', '#ff7193'),
      sw('$pink-4', '#ff4874'),
      sw('$pink-5', '#ff3465'),
      sw('$pink-6', '#d92c55'),
      sw('$pink-7', '#b32446'),
      sw('$pink-8', '#8c1c37'),
      sw('$pink-9', '#661428'),
    ];

    const teal = [
      sw('$teal-0', '#defffa'),
      sw('$teal-1', '#aefcf0'),
      sw('$teal-2', '#7ff7e5'),
      sw('$teal-3', '#57efd9'),
      sw('$teal-4', '#38e4ca'),
      sw('$teal-5', '#20d5ba'),
      sw('$teal-6', '#11c1a6'),
      sw('$teal-7', '#07a78f'),
      sw('$teal-8', '#018a75'),
      sw('$teal-9', '#006b5b'),
    ];

    const green = [
      sw('$green-0', '#defff1'),
      sw('$green-1', '#aefcda'),
      sw('$green-2', '#7ff7c3'),
      sw('$green-3', '#57efad'),
      sw('$green-4', '#37e499'),
      sw('$green-5', '#20d486'),
      sw('$green-6', '#11c074'),
      sw('$green-7', '#07a661'),
      sw('$green-8', '#01884e'),
      sw('$green-9', '#00693b'),
    ];

    const yellow = [
      sw('$yellow-0', '#fff4de'),
      sw('$yellow-1', '#fde2ae'),
      sw('$yellow-2', '#f8d080'),
      sw('$yellow-3', '#f2bf58'),
      sw('$yellow-4', '#e8ae39'),
      sw('$yellow-5', '#db9e22'),
      sw('$yellow-6', '#ca8d12'),
      sw('$yellow-7', '#b57b08'),
      sw('$yellow-8', '#9c6902'),
      sw('$yellow-9', '#825700'),
    ];

    const red = [
      sw('$red-0', '#ffdee0'),
      sw('$red-1', '#fdaeb3'),
      sw('$red-2', '#f88088'),
      sw('$red-3', '#f25863'),
      sw('$red-4', '#e83945'),
      sw('$red-5', '#db222f'),
      sw('$red-6', '#ca121f'),
      sw('$red-7', '#b50814'),
      sw('$red-8', '#9c020d'),
      sw('$red-9', '#820009'),
    ];

    const orange = [
      sw('$orange-0', '#fff7ed'),
      sw('$orange-7', '#c2410c'),
    ];

    // ── Dark theme scales ───────────────────────────────────────────────────

    const darkNeutral = [
      sw('$white', '#140d1d'),
      sw('$grey-1', '#37313f'),
      sw('$grey-2', '#484250'),
      sw('$grey-3', '#534c5b'),
      sw('$grey-4', '#605968'),
      sw('$grey-5', '#706977'),
      sw('$black-1', '#f6f6f6'),
      sw('$black-2', '#f8f8f9'),
      sw('$black-3', '#ffffff'),
    ];

    const darkGrape = [
      sw('$grape-0', '#281a3b'),
      sw('$grape-1', '#39294d'),
      sw('$grape-2', '#493a5d'),
      sw('$grape-3', '#5b4974'),
      sw('$grape-4', '#675480'),
      sw('$grape-5', '#9f90b6'),
      sw('$grape-6', '#e9e4f3'),
      sw('$grapePurple', '#f9f8fb'),
    ];

    const darkNamedBrand = [
      sw('$azaleaPink', '#ff7193'),
      sw('$navigationPurple', '#f9f8fb'),
    ];

    const darkIndigo = [
      sw('$indigo-0', '#0c1647'),
      sw('$indigo-1', '#14236e'),
      sw('$indigo-2', '#1e3192'),
      sw('$indigo-3', '#2b41b2'),
      sw('$indigo-4', '#6d82ec'),
      sw('$indigo-5', '#8fa0f5'),
      sw('$indigo-6', '#b6c2fc'),
      sw('$indigo-7', '#dee3ff'),
      sw('$indigo-8', '#ecefff'),
      sw('$indigo-9', '#f7f8ff'),
    ];

    const darkPurple = [
      sw('$purple-0', '#311d40'),
      sw('$purple-1', '#503068'),
      sw('$purple-2', '#6f448e'),
      sw('$purple-3', '#8a58ae'),
      sw('$purple-4', '#a16bc9'),
      sw('$purple-5', '#b57fdc'),
      sw('$purple-6', '#c695eb'),
      sw('$purple-7', '#d5adf5'),
      sw('$purple-8', '#e4c6fb'),
      sw('$purple-9', '#f1dfff'),
    ];

    const darkPink = [
      sw('$pink-0', '#e81143'),
      sw('$pink-1', '#ea1345'),
      sw('$pink-2', '#f21549'),
      sw('$pink-3', '#fb1d52'),
      sw('$pink-4', '#ff3465'),
      sw('$pink-5', '#ff4874'),
      sw('$pink-6', '#ff7193'),
      sw('$pink-7', '#ff99b2'),
      sw('$pink-8', '#ffc1d0'),
      sw('$pink-9', '#ffebef'),
    ];

    const darkTeal = [
      sw('$teal-0', '#006b5b'),
      sw('$teal-1', '#018a75'),
      sw('$teal-2', '#07a78f'),
      sw('$teal-3', '#11c1a6'),
      sw('$teal-4', '#20d5ba'),
      sw('$teal-5', '#38e4ca'),
      sw('$teal-6', '#57efd9'),
      sw('$teal-7', '#7ff7e5'),
      sw('$teal-8', '#aefcf0'),
      sw('$teal-9', '#defffa'),
    ];

    const darkGreen = [
      sw('$green-0', '#25c47e'),
      sw('$green-1', '#2fce88'),
      sw('$green-2', '#36d590'),
      sw('$green-3', '#3edc97'),
      sw('$green-4', '#48e8a2'),
      sw('$green-5', '#4eeca7'),
      sw('$green-6', '#57efad'),
      sw('$green-7', '#7ff7c3'),
      sw('$green-8', '#aefcda'),
      sw('$green-9', '#defff1'),
    ];

    const darkYellow = [
      sw('$yellow-0', '#d8a338'),
      sw('$yellow-1', '#dfaa3f'),
      sw('$yellow-2', '#e7b246'),
      sw('$yellow-3', '#eeb84a'),
      sw('$yellow-4', '#f0ba4d'),
      sw('$yellow-5', '#f0bb52'),
      sw('$yellow-6', '#f2bf58'),
      sw('$yellow-7', '#f8d080'),
      sw('$yellow-8', '#fde2ae'),
      sw('$yellow-9', '#fff4de'),
    ];

    const darkRed = [
      sw('$red-0', '#ce2d39'),
      sw('$red-1', '#d53541'),
      sw('$red-2', '#db3b47'),
      sw('$red-3', '#de3d49'),
      sw('$red-4', '#e24651'),
      sw('$red-5', '#ef535e'),
      sw('$red-6', '#f25863'),
      sw('$red-7', '#f88088'),
      sw('$red-8', '#fdaeb3'),
      sw('$red-9', '#ffdee0'),
    ];

    return {
      scales: [
        {
          id: 'grape',
          name: 'Brand — Grape',
          description: 'Primary brand scale. $grapePurple is the main action color; $azaleaPink and $navigationPurple are named brand accents.',
          swatches: grape,
          extras: namedBrand,
          extrasLabel: 'Named brand colors',
        },
        {
          id: 'neutral',
          name: 'Neutrals',
          description: 'Text, borders, and surfaces. The black scale carries a deep purple tint.',
          swatches: neutral,
        },
        {
          id: 'indigo',
          name: 'Indigo',
          description: 'Info states and interactive elements.',
          swatches: indigo,
        },
        {
          id: 'purple',
          name: 'Purple',
          description: 'Secondary brand hue and accent.',
          swatches: purple,
        },
        {
          id: 'pink',
          name: 'Pink',
          description: 'Accent and highlight states.',
          swatches: pink,
        },
        {
          id: 'teal',
          name: 'Teal',
          description: 'Complementary cool accent.',
          swatches: teal,
        },
        {
          id: 'green',
          name: 'Green',
          description: 'Success and positive states.',
          swatches: green,
        },
        {
          id: 'yellow',
          name: 'Yellow',
          description: 'Warning and caution states.',
          swatches: yellow,
        },
        {
          id: 'red',
          name: 'Red',
          description: 'Error and destructive action states.',
          swatches: red,
        },
        {
          id: 'orange',
          name: 'Orange',
          description: 'Caution state.',
          swatches: orange,
        },
      ],

      darkScales: [
        {
          id: 'dark-neutral',
          name: 'Neutrals',
          swatches: darkNeutral,
        },
        {
          id: 'dark-grape',
          name: 'Grape',
          swatches: darkGrape,
          extras: darkNamedBrand,
          extrasLabel: 'Named brand colors',
        },
        {
          id: 'dark-indigo',
          name: 'Indigo',
          swatches: darkIndigo,
        },
        {
          id: 'dark-purple',
          name: 'Purple',
          swatches: darkPurple,
        },
        {
          id: 'dark-pink',
          name: 'Pink',
          swatches: darkPink,
        },
        {
          id: 'dark-teal',
          name: 'Teal',
          swatches: darkTeal,
        },
        {
          id: 'dark-green',
          name: 'Green',
          swatches: darkGreen,
        },
        {
          id: 'dark-yellow',
          name: 'Yellow',
          swatches: darkYellow,
        },
        {
          id: 'dark-red',
          name: 'Red',
          swatches: darkRed,
        },
      ],
    };
  }
}
