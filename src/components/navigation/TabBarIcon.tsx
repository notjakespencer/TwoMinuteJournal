//
// Copyright (c) 2024-present Expo
//
// This source code is licensed under the MIT license found in the
// LICENSE file in the root directory of this source tree.
//
// Fork of https://github.com/oblador/react-native-vector-icons/blob/master/glyphmaps/Ionicons.json
//

import { type IconProps } from '@expo/vector-icons/build/createIconSet';
import { type ComponentProps } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';


export function TabBarIcon({ style, ...rest }: IconProps<ComponentProps<typeof Ionicons>['name']>) {
  return <Ionicons size={28} style={[{ marginBottom: -3 }, style]} {...rest} />;
} 