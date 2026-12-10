import type { ImageSourcePropType } from 'react-native';

const LOCAL_MEAL_IMAGES: Record<string, ImageSourcePropType> = {
  'local:kottu.jpg': require('../../../assets/meals/kottu.jpg'),
  'local:kiribath.jpg': require('../../../assets/meals/kiribath.jpg'),
  'local:hoppers.jpg': require('../../../assets/meals/hoppers.jpg'),
  'local:watalappan.jpg': require('../../../assets/meals/watalappan.jpg'),
  'local:pol_sambol.jpg': require('../../../assets/meals/pol_sambol.jpg'),
  'local:rice_curry.jpg': require('../../../assets/meals/rice_curry.jpg'),
  'local:string_hoppers.jpg': require('../../../assets/meals/string_hoppers.jpg'),
  'local:kokis.jpg': require('../../../assets/meals/kokis.jpg'),
  'local:chicken_curry.jpg': require('../../../assets/meals/chicken_curry.jpg'),
  'local:lamprais.jpg': require('../../../assets/meals/lamprais.jpg'),
  'local:dhal_curry.jpg': require('../../../assets/meals/dhal_curry.jpg'),
  'local:fish_curry.jpg': require('../../../assets/meals/fish_curry.jpg'),
  'local:prawn_curry.jpg': require('../../../assets/meals/prawn_curry.jpg'),
  'local:roti.jpg': require('../../../assets/meals/roti.jpg'),
  'local:kevum.jpg': require('../../../assets/meals/kevum.jpg'),
  'local:kalu_dodol.jpg': require('../../../assets/meals/kalu_dodol.jpg'),
  'local:aluwa.jpg': require('../../../assets/meals/aluwa.jpg'),
  'local:kiri_toffee.jpg': require('../../../assets/meals/kiri_toffee.jpg'),
  'local:bibikkan.jpg': require('../../../assets/meals/bibikkan.jpg'),
  'local:pittu.jpg': require('../../../assets/meals/pittu.jpg'),
  'local:vadai.jpg': require('../../../assets/meals/vadai.jpg'),
  'local:thosai.jpg': require('../../../assets/meals/thosai.jpg'),
  'local:beetroot_curry.jpg': require('../../../assets/meals/beetroot_curry.jpg'),
  'local:polos_curry.jpg': require('../../../assets/meals/polos_curry.jpg'),
  'local:cashew_curry.jpg': require('../../../assets/meals/cashew_curry.jpg'),
  'local:mutton_curry.jpg': require('../../../assets/meals/mutton_curry.jpg'),
  'local:sago_pudding.jpg': require('../../../assets/meals/sago_pudding.jpg'),
  'local:thala_guli.jpg': require('../../../assets/meals/thala_guli.jpg'),
  'local:devilled_chicken.jpg': require('../../../assets/meals/devilled_chicken.jpg'),
  'local:pork_curry.jpg': require('../../../assets/meals/pork_curry.jpg'),
  'local:egg_hopper.jpg': require('../../../assets/meals/egg_hopper.jpg'),
  'local:curd_treacle.jpg': require('../../../assets/meals/curd_treacle.jpg'),
  'local:kola_kenda.jpg': require('../../../assets/meals/kola_kenda.jpg'),
  'local:parotta.jpg': require('../../../assets/meals/parotta.jpg'),
  'local:isso_wade.jpg': require('../../../assets/meals/isso_wade.jpg'),
  'local:flat_roti.jpg': require('../../../assets/meals/flat_roti.jpg'),
  'local:roast_paan.jpg': require('../../../assets/meals/roast_paan.jpg'),
  'local:gotukola.jpg': require('../../../assets/meals/gotukola.jpg'),
};

/** Resolves either a bundled Sri Lankan dish asset key or an HTTPS URL into an Image source. */
export function resolveMealImageSource(thumbnail: string): ImageSourcePropType {
  const localAsset = LOCAL_MEAL_IMAGES[thumbnail];
  if (localAsset) {
    return localAsset;
  }
  return { uri: thumbnail };
}
