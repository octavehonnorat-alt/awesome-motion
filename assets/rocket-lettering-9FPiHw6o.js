var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { rocket } from '../prints';

export default element({
  id: 'rocket-lettering', kind: 'type', name: 'Liftoff stretch type',
  line: 'A rocket rides above the letters as they stretch.', paper: '#b6c4ff',
  sample: '<h2>Go!</h2>',
  params: paints('#ff543b', '#86d6ff'),
  setup(s) { return lettering(s, rocket, 'stretch'); },
});
`;export{e as default};