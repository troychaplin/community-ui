import type { ComponentProps, ReactNode } from 'react';
import { Icon } from '../Icon';
import { cx } from '../../utils/classNames';
import './styles.scss';

export interface FaqItem {
    question: string;
    answer: ReactNode;
}

export interface FaqListProps extends ComponentProps<'div'> {
    items: FaqItem[];
    /** The indexes of the items open at first */
    defaultOpen?: number[];
}

// Questions that open to show their answers, built on <details> so it works without JavaScript
export const FaqList = ({ items, defaultOpen = [], className, ...rest }: FaqListProps) => (
    <div className={cx('wpc-faq-list', className)} {...rest}>
        {items.map((item, index) => (
            <details key={item.question} className="wpc-faq-list__item" open={defaultOpen.includes(index)}>
                <summary className="wpc-faq-list__question">
                    {item.question}
                    <Icon name="plus" size={20} className="wpc-faq-list__icon wpc-faq-list__icon--closed" />
                    <Icon name="minus" size={20} className="wpc-faq-list__icon wpc-faq-list__icon--open" />
                </summary>
                <div className="wpc-faq-list__answer">{item.answer}</div>
            </details>
        ))}
    </div>
);
