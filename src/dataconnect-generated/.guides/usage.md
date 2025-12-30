# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createSkill, listSkills, updateProject, getPortfolio } from '@dataconnect/generated';


// Operation CreateSkill: 
const { data } = await CreateSkill(dataConnect);

// Operation ListSkills: 
const { data } = await ListSkills(dataConnect);

// Operation UpdateProject: 
const { data } = await UpdateProject(dataConnect);

// Operation GetPortfolio: 
const { data } = await GetPortfolio(dataConnect);


```