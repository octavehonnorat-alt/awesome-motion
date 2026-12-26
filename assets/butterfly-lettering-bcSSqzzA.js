var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { butterfly } from '../prints';

export default element({
  id: 'butterfly-lettering', kind: 'type', name: 'Monarch stretch type',
  line: 'A butterfly rides above the letters as they stretch.', paper: '#b4efce',
  sample: '<h2>Fly</h2>',
  params: paints('#ff8a24', '#ffcded'),
  setup(s) { return lettering(s, butterfly, 'stretch'); },
});
`;export{e as default};