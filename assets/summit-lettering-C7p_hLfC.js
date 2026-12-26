var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-lettering', kind: 'type', name: 'Alpine slant type',
  line: 'A mountain rides above the letters as they slant.', paper: '#d4e5ff',
  sample: '<h2>Peak</h2>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return lettering(s, summit, 'bend'); },
});
`;export{e as default};