import { StructureBuilder } from 'sanity/desk';
import { CogIcon, ImageIcon, DocumentsIcon, UsersIcon, TagIcon } from '@sanity/icons';
import { CustomTooltipCell } from './components/CustomTooltipCell';

export const structure = (S: StructureBuilder) =>
  S.list()
    .title('Content')
    .items([
      // Posts Section
      S.listItem()
        .title('Posts')
        .icon(DocumentsIcon)
        .child(
          S.list()
            .title('Posts')
            .items([
              S.listItem()
                .title('All Posts')
                .icon(DocumentsIcon)
                .child(
                  S.documentList()
                    .title('All Posts')
                    .filter('_type == "post"')
                    .defaultOrdering([{ field: '_createdAt', direction: 'desc' }])
                ),
              S.listItem()
                .title('Add Batch Posts')
                .icon(DocumentsIcon)
                .child(
                  S.documentList()
                    .title('Add Batch Posts')
                    .filter('_type == "batchPost"')
                ),
              S.listItem()
                .title('Generate Posts with AI')
                .icon(CogIcon)
                .child(
                  S.documentList()
                    .title('Generate Posts with AI')
                    .filter('_type == "aiPost"')
                )
            ])
        ),

      // Regular document types
      S.listItem()
        .title('Authors')
        .icon(UsersIcon)
        .child(S.documentTypeList('author')),
      S.listItem()
        .title('Categories')
        .icon(TagIcon)
        .child(S.documentTypeList('category')),
      S.listItem()
        .title('Logo')
        .icon(ImageIcon)
        .child(S.documentTypeList('logo')),
      
      // Settings Section
      S.listItem()
        .title('Settings')
        .icon(CogIcon)
        .child(
          S.list()
            .title('Settings')
            .items([
              S.documentListItem()
                .title('Set Blog Text Word Limit')
                .icon(CogIcon)
                .id('setBlogTextWordLimit')
                .schemaType('setBlogTextWordLimit'),
              S.documentListItem()
                .title('Set Meta Title Word Limit')
                .icon(CogIcon)
                .id('setMetaTitleWordLimit')
                .schemaType('setMetaTitleWordLimit'),
              S.documentListItem()
                .title('Set Meta Description Word Limit')
                .icon(CogIcon)
                .id('setMetaDescriptionWordLimit')
                .schemaType('setMetaDescriptionWordLimit')
            ])
        ),
      
      // Filter out from the automatic list
      ...S.documentTypeListItems().filter(
        (listItem) => !['media.tag', 'post', 'batchPost', 'aiPost', 'author', 'category', 'logo', 'setBlogTextWordLimit', 'setMetaTitleWordLimit', 'setMetaDescriptionWordLimit'].includes(listItem.getId() as string)
      ),
    ]); 