const wordLimitOptions = [
    { title: '300-400 words', value: '300-400' },
    { title: '200-300 words', value: '200-300' },
    { title: '400-500 words', value: '400-500' },
    { title: '>500 words', value: '500+' }
  ]
  
  export const blogTextWordLimit = {
    name: 'blogTextWordLimit',
    title: 'Blog Text Word Limit',
    type: 'document',
    icon: () => '📝',
    fields: [
      {
        name: 'wordLimit',
        title: 'Word Limit',
        type: 'string',
        options: {
          list: wordLimitOptions
        }
      }
    ]
  }
  
  export const metaTitleWordLimit = {
    name: 'metaTitleWordLimit',
    title: 'Meta Title Word Limit',
    type: 'document',
    icon: () => '📋',
    fields: [
      {
        name: 'wordLimit',
        title: 'Word Limit',
        type: 'string',
        options: {
          list: wordLimitOptions
        }
      }
    ]
  }
  
  export const metaDescriptionWordLimit = {
    name: 'metaDescriptionWordLimit',
    title: 'Meta Description Word Limit',
    type: 'document',
    icon: () => '📄',
    fields: [
      {
        name: 'wordLimit',
        title: 'Word Limit',
        type: 'string',
        options: {
          list: wordLimitOptions
        }
      }
    ]
  }
  
  export default [blogTextWordLimit, metaTitleWordLimit, metaDescriptionWordLimit] 