var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-lettering', kind: 'type', name: 'Crystal stretch type',
  line: 'A diamond rides above the letters as they stretch.', paper: '#ffdee4',
  sample: '<h2>Shine</h2>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return lettering(s, gem, 'stretch'); },
});
`;export{e as default};