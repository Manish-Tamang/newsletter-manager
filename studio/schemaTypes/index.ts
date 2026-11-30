import {newsletter} from './documents/newsletter'
import {media} from './documents/media'
import {emailTheme} from './objects/email-theme'
import {emailBlockTypes} from './blocks'

export const schemaTypes = [newsletter, media, emailTheme, ...emailBlockTypes]
