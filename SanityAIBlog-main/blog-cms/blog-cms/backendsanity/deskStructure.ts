// import { StructureBuilder } from 'sanity/desk'
// import { definePlugin, DocumentActionComponent } from 'sanity'
// import { FiFileText, FiUsers, FiTag, FiList, FiCpu, FiImage } from 'react-icons/fi'
// import BatchCreatePosts from './components/BatchCreatePosts'
// import GeneratePostsWithAI from './components/GeneratePostsWithAI'
// import bulkDeleteAction from './actions/bulkDeletePosts'
// import type { DocumentActionsContext } from 'sanity'

// export const deskStructure = definePlugin({
//   name: 'deskStructure',
//   document: {
//     // Enable bulk actions for posts
//     actions: (prev, context: DocumentActionsContext) => {
//       if (context.schemaType === 'post') {
//         return [...prev, bulkDeleteAction]
//       }
//       return prev
//     },
//     // Enable selection mode for posts
//     list: {
//       layout: 'default',
//       defaultLayout: 'default',
//       selectionList: true,
//       menuItems: (S) => [
//         {
//           title: 'Bulk Delete',
//           action: 'bulkDelete',
//           icon: () => '🗑️'
//         }
//       ]
//     }
//   },
//   structure: (S) => 
//     S.list()
//       .title('Content')
//       .items([
//         S.listItem()
//           .title('Posts')
//           .child(
//             S.list()
//               .title('Posts')
//               .items([
//                 S.listItem()
//                   .title('All Posts')
//                   .child(S.documentTypeList('post')),
//                 S.listItem()
//                   .title('Add Batch Posts')
//                   .child(BatchCreatePosts),
//                 S.listItem()
//                   .title('Generate Posts with AI')
//                   .child(GeneratePostsWithAI)
//               ])
//           ),
//         S.listItem()
//           .title('Authors')
//           .child(S.documentTypeList('author')),
//         S.listItem()
//           .title('Categories')
//           .child(S.documentTypeList('category')),
//         S.listItem()
//           .title('Logo')
//           .child(S.documentTypeList('logo'))
//       ])
// })

// export default deskStructure 


// import { StructureBuilder } from 'sanity/desk'
// import { FiSettings, FiSliders } from 'react-icons/fi'

// export const structure = (S: StructureBuilder) =>
//   S.list()
//     .title('Content')
//     .items([
//       // Posts
//       S.documentTypeListItem('post')
//         .title('Posts'),
      
//       // Authors
//       S.documentTypeListItem('author')
//         .title('Authors'),
      
//       // Categories
//       S.documentTypeListItem('category')
//         .title('Categories'),
      
//       // Logo
//       S.documentTypeListItem('logo')
//         .title('Logo'),
      
//       S.divider(),
      
//       // Settings
//       S.listItem()
//         .title('Settings')
//         .icon(FiSettings)
//         .child(
//           S.list()
//             .title('Settings')
//             .items([
//               S.listItem()
//                 .title('Set Blog Text Word Limit')
//                 .icon(FiSliders)
//                 .child(S.documentTypeList('blogTextWordLimit')),
//               S.listItem()
//                 .title('Set Meta Title Word Limit')
//                 .icon(FiSliders)
//                 .child(S.documentTypeList('metaTitleWordLimit')),
//               S.listItem()
//                 .title('Set Meta Description Word Limit')
//                 .icon(FiSliders)
//                 .child(S.documentTypeList('metaDescriptionWordLimit'))
//             ])
//         )
//     ]) 


import { StructureBuilder } from 'sanity/desk'
import { definePlugin, DocumentActionComponent } from 'sanity'
import { FiFileText, FiUsers, FiTag, FiList, FiCpu, FiImage, FiSettings } from 'react-icons/fi'
import BatchCreatePosts from './components/BatchCreatePosts'
import GeneratePostsWithAI from './components/GeneratePostsWithAI'
import bulkDeleteAction from './actions/bulkDeletePosts'
import type { DocumentActionsContext } from 'sanity'

export const deskStructure = definePlugin({
  name: 'deskStructure',
  document: {
    // Enable bulk actions for posts
    actions: (prev, context: DocumentActionsContext) => {
      if (context.schemaType === 'post') {
        return [...prev, bulkDeleteAction]
      }
      return prev
    },
    // Enable selection mode for posts
    list: {
      layout: 'default',
      defaultLayout: 'default',
      selectionList: true,
      menuItems: (S) => [
        {
          title: 'Bulk Delete',
          action: 'bulkDelete',
          icon: () => '🗑️'
        }
      ]
    }
  },
  structure: (S) => 
    S.list()
      .title('Content')
      .items([
        S.listItem()
          .title('Posts')
          .icon(FiFileText)
          .child(
            S.list()
              .title('Posts')
              .items([
                S.listItem()
                  .title('All Posts')
                  .icon(FiFileText)
                  .child(S.documentTypeList('post')),
                S.listItem()
                  .title('Add Batch Posts')
                  .icon(FiList)
                  .child(BatchCreatePosts),
                S.listItem()
                  .title('Generate Posts with AI')
                  .icon(FiCpu)
                  .child(GeneratePostsWithAI)
              ])
          ),
        S.listItem()
          .title('Authors')
          .icon(FiUsers)
          .child(S.documentTypeList('author')),
        S.listItem()
          .title('Categories')
          .icon(FiTag)
          .child(S.documentTypeList('category')),
        S.listItem()
          .title('Logo')
          .icon(FiImage)
          .child(S.documentTypeList('logo')),

        // Settings Section
        S.listItem()
          .title('Settings')
          .icon(FiSettings)
          .child(
            S.list()
              .title('Settings')
              .items([
                S.documentListItem()
                  .schemaType('setBlogTextWordLimit')
                  .title('Set Blog Text Word Limit')
                  .icon(FiSettings)
                  .id('setBlogTextWordLimit'),
                S.documentListItem()
                  .schemaType('setMetaTitleWordLimit')
                  .title('Set Meta Title Word Limit')
                  .icon(FiSettings)
                  .id('setMetaTitleWordLimit'),
                S.documentListItem()
                  .schemaType('setMetaDescriptionWordLimit')
                  .title('Set Meta Description Word Limit')
                  .icon(FiSettings)
                  .id('setMetaDescriptionWordLimit')
              ])
          )
      ])
})

export default deskStructure 