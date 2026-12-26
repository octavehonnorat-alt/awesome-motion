var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { daisy } from '../prints';

export default element({
  id: 'daisy-lettering', kind: 'type', name: 'Daisy float type',
  line: 'A flower rides above the letters as they float.', paper: '#d6ccff',
  sample: '<h2>Hello</h2>',
  params: paints('#ff632d', '#ffe657'),
  setup(s) { return lettering(s, daisy, 'float'); },
});
`;export{e as default};