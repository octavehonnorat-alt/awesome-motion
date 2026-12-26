var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { cherry } from '../prints';

export default element({
  id: 'cherry-lettering', kind: 'type', name: 'Cherry float type',
  line: 'A cherry rides above the letters as they float.', paper: '#ffd2e6',
  sample: '<h2>Pair</h2>',
  params: paints('#ff4860', '#7acf5c'),
  setup(s) { return lettering(s, cherry, 'float'); },
});
`;export{e as default};