var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { koi } from '../prints';

export default element({
  id: 'koi-lettering', kind: 'type', name: 'Koi fan type',
  line: 'A fish rides above the letters as they fan.', paper: '#89e2e4',
  sample: '<h2>Swim</h2>',
  params: paints('#ff6935', '#ffeab2'),
  setup(s) { return lettering(s, koi, 'fan'); },
});
`;export{e as default};