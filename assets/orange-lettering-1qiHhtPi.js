var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-lettering', kind: 'type', name: 'Citrus fan type',
  line: 'A slice rides above the letters as they fan.', paper: '#fff0a3',
  sample: '<h2>Zest</h2>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return lettering(s, orange, 'fan'); },
});
`;export{e as default};