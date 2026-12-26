var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { bloom } from '../prints';

export default element({
  id: 'bloom-lettering', kind: 'type', name: 'Dahlia slant type',
  line: 'A blossom rides above the letters as they slant.', paper: '#f9c4df',
  sample: '<h2>Flora</h2>',
  params: paints('#ff66b7', '#ffbd43'),
  setup(s) { return lettering(s, bloom, 'bend'); },
});
`;export{e as default};