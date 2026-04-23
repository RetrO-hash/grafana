import { css } from '@emotion/css';

import { type GrafanaTheme2, textUtil } from '@grafana/data';
import { Stack, Tag, useStyles2, RenderUserContentAsHTML } from '@grafana/ui';

export function AnnotationTooltipBody({
  text,
  title,
  alertText,
  tags,
}: {
  title?: string | null;
  text: string;
  alertText: string;
  tags: string[];
}) {
  const styles = useStyles2(getStyles);
  return (
    <div className={styles.body}>
      {title && <RenderUserContentAsHTML component="div" content={title} />}
      {text && <RenderUserContentAsHTML component="div" className={styles.text} content={text} />}
      {alertText}
      <div>
        <Stack gap={0.5} wrap={true}>
          {tags.map((t, i) => (
            <Tag data-testid={'annotation-tag'} name={t} key={`${t}-${i}`} />
          ))}
        </Stack>
      </div>
    </div>
  );
}

const getStyles = (theme: GrafanaTheme2) => ({
  body: css({
    label: 'annotation-body',
    padding: theme.spacing(1),
    fontSize: theme.typography.bodySmall.fontSize,
    color: theme.colors.text.secondary,
    fontWeight: 400,
    a: {
      color: theme.colors.text.link,
      '&:hover': {
        textDecoration: 'underline',
      },
    },
  }),
  text: css({
    paddingBottom: theme.spacing(1),
  }),
});
